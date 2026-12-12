import type { BlogPost } from "./types";

// TODO(owner-review): draft written for SEO; check every claim, then set draft: false and the real publishedAt
export const websiteRedesignSeo: BlogPost = {
    slug: "website-redesign-without-losing-seo",
    draft: true,
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    category: "Web development",
    title: "How to redesign a website without losing your search rankings",
    metaTitle: "Website Redesign Without Losing SEO: A Step-by-Step Plan",
    metaDescription:
        "Redesigning your website? Follow this step-by-step plan to keep your search rankings: URL mapping, 301 redirects, content, metadata and checks after launch.",
    excerpt:
        "A redesign can lift conversions, or wipe out years of search traffic overnight. The difference is almost always in the preparation.",
    relatedServices: ["website-redesign", "web-development", "website-maintenance"],
    sections: [
        {
            id: "why-traffic-drops",
            heading: "Why redesigns lose traffic",
            blocks: [
                "Search engines rank individual pages, not websites. When a redesign changes URLs without redirects, removes content that was ranking or changes titles and headings carelessly, the signals those pages earned over years are lost. Traffic drops, and it can take months to recover.",
                "The fix isn't to avoid redesigning. It's to treat your existing rankings as an asset and plan the move around them.",
            ],
        },
        {
            id: "audit",
            heading: "1. Record what you have",
            blocks: [
                "Before anything changes, crawl the current site and export every URL, along with its title, description and main heading. From Google Search Console, export the pages and search queries that bring traffic, and note which pages earn links from other sites. These are the pages you must protect.",
            ],
        },
        {
            id: "url-map",
            heading: "2. Map every old URL to a new one",
            blocks: [
                "Keep URLs the same wherever you can. Where they must change, create a redirect map: each old URL points to the single most relevant new page. Avoid sending everything to the home page, which search engines tend to treat like a missing page.",
                "Use permanent (301) redirects, point them straight at the final URL rather than through a chain, and keep them in place long term.",
            ],
        },
        {
            id: "content",
            heading: "3. Keep the content that ranks",
            blocks: [
                "Pages that rank do so because of what's on them. Redesign the layout freely, but keep the substance of ranking content, improve it where you can and keep each page focused on the search it already wins. If you merge pages, redirect the old ones to the merged page.",
            ],
        },
        {
            id: "technical",
            heading: "4. Get the technical details right",
            blocks: [
                [
                    "Titles, meta descriptions and one clear main heading on every page.",
                    "Canonical tags that point to the right URL on the right domain.",
                    "An updated XML sitemap submitted in Search Console.",
                    "No accidental noindex tags or blocked folders carried over from the staging site.",
                    "Structured data, image alt text and internal links rebuilt for the new pages.",
                    "Page speed at least as good as before, measured on mobile.",
                ],
            ],
        },
        {
            id: "after-launch",
            heading: "5. Check everything after launch",
            blocks: [
                "On launch day, test the redirect map, crawl the new site for broken links and submit the sitemap. For the following weeks, watch Search Console for crawl errors and compare traffic on your key pages with the export you made before. Small dips are normal; a sharp drop on one page usually points to a missing redirect or lost content you can fix quickly.",
            ],
        },
        {
            id: "help",
            heading: "Planning a redesign?",
            blocks: [
                "Our [website redesign](/services/website-redesign) projects follow exactly this plan, and our [website maintenance](/services/website-maintenance) keeps the new site fast and healthy after launch.",
            ],
        },
    ],
};
