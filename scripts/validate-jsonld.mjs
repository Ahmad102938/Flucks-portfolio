#!/usr/bin/env node
// Validates the JSON-LD structured data on every page in the sitemap.
//
// Usage: start the production server (npm run build && npm start), then
//   node scripts/validate-jsonld.mjs [baseUrl]        default: http://127.0.0.1:3000
//
// Checks, per page: every block parses; the fields Google needs for each rich-result type are
// present; URLs point at the canonical host; @id references resolve; FAQ answers are visible on
// the page; and nothing we must never publish appears (ratings, reviews, TODO notes).
// Exits 1 if any page fails. It is not a replacement for Google's Rich Results Test, which
// should still be run on the live site after deploying.

const base = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");
const CANONICAL = "https://flucks.in";

const errors = [];
const warn = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

const decode = (s) =>
    s
        .replace(/<[^>]+>/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#x27;|&#39;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&nbsp;/g, " ");
const norm = (s) => decode(s).replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();

// Required properties per type (Google rich-result docs plus what we always set)
const REQUIRED = {
    ProfessionalService: ["name", "url", "logo"],
    WebSite: ["name", "url"],
    BreadcrumbList: ["itemListElement"],
    FAQPage: ["mainEntity"],
    Service: ["name", "provider", "url"],
    CreativeWork: ["name", "url", "creator"],
    Article: ["headline", "datePublished", "author"],
    BlogPosting: ["headline", "datePublished", "author"],
};
const FORBIDDEN_TYPES = ["AggregateRating", "Review"];

function walk(node, visit) {
    if (Array.isArray(node)) return node.forEach((n) => walk(n, visit));
    if (node && typeof node === "object") {
        visit(node);
        Object.values(node).forEach((v) => walk(v, visit));
    }
}

async function checkPage(path) {
    const res = await fetch(base + path, { redirect: "manual" });
    if (res.status !== 200) return fail(path, `HTTP ${res.status}`);
    const html = await res.text();
    const bodyText = norm(html.replace(/<script[\s\S]*?<\/script>/g, " "));
    const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
        (m) => m[1],
    );
    if (!blocks.length) return fail(path, "no JSON-LD");

    const nodes = [];
    for (const raw of blocks) {
        let data;
        try {
            data = JSON.parse(raw);
        } catch (e) {
            fail(path, `invalid JSON: ${e.message}`);
            continue;
        }
        if (/TODO/.test(raw)) fail(path, "JSON-LD contains a TODO note");
        for (const item of [].concat(data)) {
            if (item["@context"] !== "https://schema.org") fail(path, `${item["@type"]} without schema.org @context`);
            nodes.push(item);
        }
    }

    const ids = new Set();
    const refs = [];
    const types = new Set();
    for (const top of nodes)
        walk(top, (n) => {
            if (n["@type"]) types.add(n["@type"]);
            if (n["@id"] && Object.keys(n).length > 1) ids.add(n["@id"]);
            if (n["@id"] && Object.keys(n).length === 1) refs.push(n["@id"]);
            if (FORBIDDEN_TYPES.includes(n["@type"]) || n.aggregateRating || n.review)
                fail(path, "ratings/reviews markup is not allowed");
            for (const [k, v] of Object.entries(n)) {
                if (typeof v !== "string" || !/^https?:\/\//.test(v) || k === "sameAs") continue;
                if (/^https?:\/\/(www\.)?flucks\.in/.test(v) && !v.startsWith(CANONICAL))
                    fail(path, `${k} uses a non-canonical host: ${v}`);
                if (/localhost|127\.0\.0\.1|vercel\.app/.test(v)) fail(path, `${k} points at a dev host: ${v}`);
            }
        });

    for (const node of nodes) {
        const type = node["@type"];
        for (const prop of REQUIRED[type] || []) if (node[prop] == null) fail(path, `${type} missing "${prop}"`);

        if (type === "BreadcrumbList") {
            const items = node.itemListElement || [];
            if (items.length < 2) fail(path, "BreadcrumbList needs at least 2 items");
            items.forEach((it, i) => {
                if (it.position !== i + 1) fail(path, `breadcrumb position ${it.position} should be ${i + 1}`);
                if (!it.name || !it.item) fail(path, "breadcrumb item without name/item");
            });
            const last = items.at(-1)?.item;
            if (last && new URL(last).pathname !== (path === "/" ? "/" : path))
                fail(path, `last breadcrumb is ${last}, not this page`);
        }

        if (type === "FAQPage") {
            const qs = node.mainEntity || [];
            if (!qs.length) fail(path, "FAQPage without questions");
            for (const q of qs) {
                if (q["@type"] !== "Question" || !q.name || !q.acceptedAnswer?.text)
                    fail(path, "malformed FAQ question");
                // Google requires FAQ content to be visible on the page
                else if (!bodyText.includes(norm(q.name)) || !bodyText.includes(norm(q.acceptedAnswer.text)))
                    fail(path, `FAQ not visible on page: "${q.name}"`);
            }
        }

        if (node.url && new URL(node.url).pathname !== path && ["Service", "CreativeWork"].includes(type))
            fail(path, `${type} url ${node.url} is not this page`);
    }

    for (const ref of refs) if (!ids.has(ref) && !globalIds.has(ref)) fail(path, `unresolved @id ${ref}`);
    if (!types.has("ProfessionalService")) fail(path, "Organization (ProfessionalService) missing");
    if (path.startsWith("/services/") && !types.has("Service")) warn.push(`${path}: no Service schema`);
    if (path !== "/" && !types.has("BreadcrumbList")) warn.push(`${path}: no BreadcrumbList`);
    return [...types];
}

const globalIds = new Set();
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (!paths.length) {
    console.error("No URLs in sitemap. Is the server running at " + base + "?");
    process.exit(1);
}

for (const path of paths) {
    const types = await checkPage(path);
    if (types) console.log(`${path.padEnd(44)} ${types.join(", ")}`);
}

if (warn.length) console.log("\nWarnings:\n  " + warn.join("\n  "));
if (errors.length) {
    console.error(`\n${errors.length} error(s):\n  ` + errors.join("\n  "));
    process.exit(1);
}
console.log(`\nOK: ${paths.length} pages, structured data valid.`);
