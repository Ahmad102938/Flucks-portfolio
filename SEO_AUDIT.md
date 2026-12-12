# SEO Audit: flucks.in (Phase 0)

Audited 2026-12-12 on branch `seo/overhaul` (cut from `feat/seo` @ `b0d8e12`).
Method: code read; `next build` + `next start` locally, with every sitemap URL parsed from server-rendered HTML (what Google receives before JS); `curl` against production.

Legend: ✅ exists and correct · ⚠️ exists but wrong · ❌ missing

---

## 0.1 Stack and structure

| Item | Finding |
|---|---|
| Framework | ✅ **Next.js 16.1.2**, **App Router**, Turbopack build, React 19.2 |
| TypeScript | ✅ strict, `@/*` path alias. `tsc --noEmit` passes. |
| Styling | Tailwind CSS 3.4 + `tailwindcss-animate`, two CSS modules (preloader, hamburger), `app/globals.css` |
| Animation | `motion` 12 (Framer Motion), `lenis` 1.3 smooth scroll (`components/ui/smooth-scroll.tsx`), `simplex-noise` (wavy background). No GSAP. No split-text library: word/letter splitting is hand-written (see 0.4). |
| Fonts | ✅ `next/font/local` in `app/layout.tsx:18-43` (Geist preloaded; Fraunces/Playfair `preload: false`). `next/font` defaults to `display: swap`. |
| Hosting | Vercel (response headers `server: Vercel`, `x-vercel-id: bom1`). No `vercel.json`, no `middleware.ts` / `proxy.ts`. `next.config.ts` only configures images. |
| CMS | **Cloudinary**: `lib/works.ts` lists every resource tagged `project` (title/slug/category/cover/link, cached 1 h). Case-study text comes from `constants/projects.ts`, keyed by slug. |
| Lint | ⚠️ **Broken before any change.** `npm run lint` → `next lint`, which was removed in Next 16 ("Invalid project directory …/lint"). `npx eslint .` crashes: `eslint.config.mjs` wraps `eslint-config-next@16` (already flat config) in `FlatCompat` → circular-structure error. Must be fixed for rule 8; this is a config-only fix with no new dependency. |
| Build | ✅ `next build` succeeds (37 static pages). Warning: multiple lockfiles (`/Users/masum/package-lock.json`); fix with `turbopack.root`. |

### Routes

| Route | Type | Data source |
|---|---|---|
| `/` | static | `app/page.tsx` (hard-coded arrays) + `constants/home.json` (nav, hero slider) + section components |
| `/about` | static | `constants/about.ts` + `components/about/*` |
| `/services` | static | `constants/services.ts` (hero, 4 ServiceBlocks, CTA) + index of `constants/service-pages.ts` |
| `/services/[slug]` | SSG, 11 paths, `dynamicParams=false` | `constants/service-pages.ts` (5 core + 6 "focus" pages with `parent`) |
| `/works` | ISR 1 h | Cloudinary (`getWorks`) + `constants/reviews.ts` |
| `/works/[slug]` | SSG/ISR, 8 paths | Cloudinary + `constants/projects.ts` + `IN_PROGRESS_PROJECTS` |
| `/terms` `/privacy` `/legal` `/credits` | static | `constants/legal.ts` via `components/legal-page.tsx` |
| `not-found` | 404 | `app/not-found.tsx` + `components/not-found-hero.tsx` |
| `/sitemap.xml` `/robots.txt` `/opengraph-image` `/icon.png` `/apple-icon.png` | metadata routes | |
| `/api/contact` (POST, nodemailer), `/api/works` (JSON) | API | |

**Shared layout:** `components/site-header.tsx` → `components/ui/resizable-navbar.tsx` (nav items from `home.json`: Home, About Us, Works, Services); `components/site-footer.tsx` (link columns from `constants/footer.ts` + "What we build" row of the 5 core services); contact form `components/ui/lets-connect.tsx` (home only, lazy). The service page and case-study CTA is `components/services/ServicesCTA.tsx`. Root layout adds the preloader, Lenis, page transition, custom cursor and Organization JSON-LD.

---

## 0.2 Host, canonical and redirects. **The situation is different from the brief, and worse.**

**Production today (curl, 2026-12-12):**

```
https://flucks.in/      → 307 Temporary → https://www.flucks.in/   (Vercel domain setting)
http://flucks.in/       → 308 → https://flucks.in/
https://www.flucks.in/  → 200
<link rel="canonical" href="https://flucks.in"/>        ← served on www
og:url https://flucks.in · robots.txt "Host: https://flucks.in" · all 27 sitemap <loc> on https://flucks.in
```

So **www is the primary domain in Vercel**, while **every canonical, og:url and sitemap URL points at the apex, which 307s back to www**. Google gets contradictory signals on every page: a canonical target that redirects, a sitemap made entirely of redirecting URLs, and a *temporary* (307) rather than permanent redirect. This alone can explain why only the brand query ranks.

| Item | Status | Where |
|---|---|---|
| `SITE_URL` constant | ⚠️ already exists (`constants/site.ts:5`), but defaults to **`https://www.flucks.in`**, and the comment says "flucks.in redirects to www". Production renders the apex, so either `NEXT_PUBLIC_SITE_URL=https://flucks.in` is set in Vercel or production runs a commit from before `c1e432d` (where the default changed). **Owner: please check both in Vercel.** |
| `metadataBase` | ✅ uses SITE_URL (`app/layout.tsx:46`) |
| Canonical / OG URL | ✅ per page, via `pageMetadata({path})` (`lib/metadata.ts:26,33`) |
| Sitemap / robots / JSON-LD | ✅ all read SITE_URL (`app/sitemap.ts`, `app/robots.ts`, `lib/structured-data.ts`, `constants/legal.ts:26`, `app/opengraph-image.tsx:14`) |
| Hard-coded hosts | ✅ No hard-coded `www.flucks.in` in code apart from the default in `constants/site.ts:5`. Internal links are all relative. (`audition.flucks.in` in `constants/projects.ts:123,288` is a different site.) |
| Redirect rules | ❌ none in code. The only redirect is Vercel's 307 apex→www. |
| Trailing slash | ✅ consistent: no trailing slash; `/about/` → 308 `/about`; canonicals have no slash. |
| 404 canonical | ⚠️ the 404 page inherits the root canonical (`https://…/`) from the layout. It is noindex, so this is low impact, but it should not declare a canonical. |

> ⚠️ **Redirect-loop hazard for Phase 1.** If I add a www→apex 301 in `next.config` while Vercel still redirects apex→www, the site loops and goes down. The code redirect and the Vercel domain switch must ship together, in this order: (1) in Vercel → Domains, make `flucks.in` primary and set `www.flucks.in` to "Redirect to flucks.in (308)"; (2) then deploy. Alternatively we standardise on **www** (zero hosting change). Decision needed; see **Q1**.

---

## 0.3 Metadata per page (server-rendered HTML)

`lang="en"` and `og:locale=en_IN` on every page. Every page has its own canonical, og:url, an og:image (`/opengraph-image`) and `twitter:card=summary_large_image`. There is no robots meta on any indexable page (default index,follow); the 404 has `noindex`.

| Route | Title (len) | Desc len | Unique | Notes |
|---|---|---|---|---|
| `/` | Flucks \| Web, App & AI Development Studio · India & Worldwide (61) | 160 | ✅ | "Studio", not "agency/company" |
| `/services` | Web, App, MVP & AI Automation Services · Flucks (47) | 162 ⚠️ | ✅ | |
| `/services/web-development` | Web Development Company in India & Worldwide · Flucks (53) | 166 ⚠️ | ✅ | **cannibalises** `…-company-india` |
| `/services/mobile-app-development` | Mobile App Development Company: iOS & Android · Flucks (54) | 164 ⚠️ | ✅ | no "India" |
| `/services/mvp-development` | MVP Development Company for Startups · Flucks (45) | 148 | ✅ | no "India" |
| `/services/ai-automation` | AI Automation & Integration: Chatbots, RAG, Workflows · Flucks (62) | 164 ⚠️ | ✅ | |
| `/services/product-design` | UI/UX Design & Product Design Agency · Flucks (45) | 162 ⚠️ | ✅ | |
| `/services/ai-chatbot-development` | AI Chatbot Development Company · Flucks (39) | 171 ⚠️ | ✅ | |
| `/services/rag-development` | RAG Development: Pipelines & Knowledge Bases · Flucks (53) | 165 ⚠️ | ✅ | |
| `/services/workflow-automation` | AI Workflow Automation Services · Flucks (40) | 170 ⚠️ | ✅ | no "n8n" |
| `/services/website-redesign` | Website Redesign Services That Keep Your SEO · Flucks (53) | 171 ⚠️ | ✅ | |
| `/services/website-maintenance` | Website & App Maintenance and Support Services · Flucks (55) | 162 ⚠️ | ✅ | |
| `/services/web-development-company-india` | Web & App Development Company in India · Flucks (47) | 166 ⚠️ | ✅ | |
| `/about` | About Us: Design & Engineering Studio in India · Flucks (55) | 154 | ✅ | |
| `/works` | Case Studies: Web, App & AI Projects · Flucks (45) | 149 | ✅ | |
| `/works/acure-xpress` | Acure Xpress: Product Development Case Study (53) | **51** ⚠️ | ✅ | "currently in development" |
| `/works/beyond-bell` | Beyond Bell: PWA Development Case Study (48) | **50** ⚠️ | ✅ | same |
| `/works/music-streaming` | Music Streaming: **Ios** Development Case Study (52) | 193 ⚠️ | ✅ | Cloudinary category is title-cased ("Ios"); the app is described as a *mobile* app |
| `/works/dreamblend` | Dreamblend: **Ios** Development Case Study (47) | 180 ⚠️ | ✅ | |
| `/works/flenzo` | Flenzo: **Product and Solution** Case Study (48) | 199 ⚠️ | ✅ | vague category |
| `/works/urban-guest` | Urban Guest: Web Development Case Study (48) | 188 ⚠️ | ✅ | |
| `/works/videolab` | VideoLab: AI Automation Case Study (43) | 201 ⚠️ | ✅ | |
| `/works/registration` | Registration: **Value & Information** Case Study (53) | 202 ⚠️ | ✅ | the project name "Registration" is generic |
| `/terms` `/privacy` `/legal` `/credits` | 21 / 23 / 21 / 16 | 154/191/42/134 | ✅ | fine for legal pages |
| 404 | Page not found · Flucks | 160 (root default) | – | noindex ✅, inherits root canonical ⚠️ |

Summary: titles are unique and well-formed. The weaknesses are 15 descriptions over 160 characters (truncated in SERPs), keyword gaps ("agency", "India" on MVP/mobile, "n8n"), Cloudinary category strings leaking into titles, and no hreflang (not needed; see 0.11).

---

## 0.4 Headings and on-page content

### Known issues: all confirmed

| Issue | Status | Cause / location |
|---|---|---|
| H1 "Web, app & AI products.Built with precision." | ⚠️ confirmed | `app/page.tsx:91-94`: two `display:block` spans on separate JSX lines. JSX drops newline-only whitespace between elements, so `textContent` has no space. |
| "OurWorks" | ⚠️ confirmed | `components/ui/our-works.tsx:26-32`: `<motion.h2 class="flex … gap-2">` with two spans. The **visual** gap comes from CSS `gap`; JSX drops the whitespace. |
| "Let'sConnect" | ⚠️ confirmed | `components/ui/lets-connect.tsx:189-194`: same pattern (flex + gap). |
| "Clients ship it.Then come back." | ⚠️ **also found** (`/works` H2) | `components/reviews-showcase.tsx:169`: headline array rendered as block lines |
| 15 project names as H2 | ⚠️ confirmed | `components/ui/hero-parallax.tsx:159` (`ProductCard` renders `<h2>`), fed by `PARALLAX_PRODUCTS` in `app/page.tsx:35-51`. **The home page has 21 H2s.** |
| MVP H1 lacks keyword | ⚠️ confirmed | `constants/service-pages.ts:197` "From idea to a product people can use." |
| "MVP development company" only in title | ⚠️ confirmed | body never uses the phrase |
| "agency" barely used | ⚠️ confirmed | appears in the product-design title and the shared FAQ "Are you a freelancer or an agency?"; about.ts says "We're more than an agency" |

**Why the spaces disappear, exactly.** No split-text utility is involved in these three cases. They are JSX formatting artefacts: whitespace that contains a newline between two JSX elements is removed at compile time, so `<span>Our</span>⏎<span>Works</span>` becomes `OurWorks` in the DOM. The visible gap is produced by flex `gap` or `display:block`. **Fix with no visual change:** insert `{" "}` between the spans. Inside a flex container a whitespace-only text run creates no flex item, and between block boxes it collapses, so the rendering is pixel-identical.
The actual split-text components handle spaces correctly: `HeadlineReveal` (`components/services/service-motion.tsx:12-30`) inserts real `" "` text nodes; `TitleReveal` (`components/case-study/case-study-motion.tsx:201-218`) puts `aria-label={text}` on the H1, `aria-hidden` on the letter spans, and ` ` between words; `ServicesCTA` and `ScrollQuote` insert `" "`. ✅

### Other heading problems
- `/` : H3 "HealthCore / Healthcare App Development" (`our-works.tsx:59-60`) is a template label sitting on the **Dreamblend** image (`/assets/works/dreamblend.webp`); H4 "Automation" and "Music App" are generic.
- `/about`: the metric values "50+", "3+", "10+", "24/7" are H3s (`components/about/Metrics.tsx:13`); the hero subtitle is an H3 before any H2 (`about/Hero.tsx:42`).
- Every page: footer column labels "The Good / The Boring / The Cool" are H3s (`site-footer.tsx:98`). Low impact, but they pollute the outline of every page.
- `/services`: H1 "Our Services" (no keyword); H2s come from `constants/services.ts`.
- `/works`: H1 "Our Works" (no keyword).
- Every page has exactly **one H1** ✅.

### Visible word count (SSR body text, including nav and footer, ~150 words of chrome)
`/` 698 · `/services` 318 · service pages 445–592 · `/about` 279 · `/works` 348 · case studies 260–344 · **in-progress works 94** · legal 188–429.
→ Service pages carry only about 300–440 words of unique copy each, which is thin for competitive commercial terms.

---

## 0.5 Structured data. **Already largely in place.**

| Schema | Status | Where |
|---|---|---|
| `ProfessionalService` + `WebSite` | ✅ every page | `lib/structured-data.ts:17-60`, rendered in `app/layout.tsx:70`. `areaServed` = India + "Worldwide" ⚠️ (to be replaced by the explicit list); `sameAs` = X, LinkedIn (**personal** profile), GitHub. |
| `Service` | ✅ all 11 service pages | `serviceSchema` |
| `FAQPage` | ✅ service pages, generated from the same `faqs` array that renders the visible accordion (can't drift) | `app/services/[slug]/page.tsx:60` |
| `FAQPage` on home | ❌ the home FAQ (`components/ui/faq-section.tsx:14`) has no schema |
| `BreadcrumbList` | ✅ `/services`, service pages, case studies. ❌ `/about`, `/works`, legal pages |
| `CreativeWork` | ✅ case studies (`caseStudySchema`). In-progress pages also get it ⚠️ |
| `JsonLd` component | ✅ `components/json-ld.tsx`, escapes `<` |
| `BlogPosting` | ❌ no blog |
| `AggregateRating` / `Review` | ✅ none (correct). Note: `/works` shows **visible** "5.0 ★ (3)" from `constants/reviews.ts`. Fine as visible content; do not mark it up. |

All 27 pages' JSON-LD parsed without error.

---

## 0.6 Sitemap and robots

| Item | Status |
|---|---|
| `app/sitemap.ts` | ⚠️ `lastModified: new Date()` for **every URL** (`sitemap.ts:8-11`). Production shows all 27 at `2026-12-11T17:49:39.828Z`. |
| URLs | ⚠️ on production, all 27 are on the apex host, which redirects (0.2) |
| Inclusion | ⚠️ includes `/works/acure-xpress` and `/works/beyond-bell` (94-word placeholders). Otherwise it lists every route (`/`, `/works`, `/services`, 11 services, `/about`, 8 works, 4 legal). No route is missing. |
| `priority` / `changefreq` | present; Google ignores them (harmless) |
| `app/robots.ts` | ✅ `Allow: /`, `Disallow: /api/`, sitemap reference. `Host:` line present (Google ignores it; harmless, will remove) |

---

## 0.7 Thin, placeholder and orphan pages

### `/works/*` classification
| Slug | Class | Notes |
|---|---|---|
| dreamblend | ✅ real case study (~300 w) | App Store link, client quote |
| flenzo | ✅ real (~280 w) | ⚠️ **"Preview site" links to `https://audition.flucks.in`**, which is the *Registration* site (`projects.ts:123`); the /works card links to `smart-routing-system.vercel.app` |
| urban-guest | ✅ real (~310 w) | live site urbanguest.in |
| videolab | ✅ real (~316 w) | ⚠️ **"Preview site" links to `https://www.google.com`** (placeholder link in Cloudinary context); ⚠️ testimonial attributed to "Project Team, VideoLab", not a named person |
| music-streaming | ✅ real (~344 w) | client "Atul" (first name only) |
| registration | ✅ real but weakly named (~260 w) | category "Value & Information" |
| **acure-xpress** | ❌ placeholder (94 w) | in `IN_PROGRESS_PROJECTS` |
| **beyond-bell** | ❌ placeholder (94 w) | in `IN_PROGRESS_PROJECTS` |

All real case studies are thin (260–344 words) and their metrics are mostly feature counts ("1 Unified Audition Journey", "All Community"), not results.
`IN_PROGRESS_PROJECTS` (`constants/projects.ts:407`) already exists, so it can drive noindex and sitemap exclusion directly.

### Homepage project names: **template placeholders over third-party artwork** 🚩
- `PARALLAX_PRODUCTS` (`app/page.tsx:35-51`): 15 generic titles (E-Commerce Reform, Crypto Exchange, Enterprise CRM, Dev Tools…), all linking to `/works`, with thumbnails `public/assets/featuredWork/aset*.webp`.
- I opened these images. They are **other designers' Dribbble-style shots**, for example a "Recognify" branding-agency site, and a "Coingems" crypto app that still carries the template text *"There will be a header two lines long, you need to write it here"*.
- The **hero carousel** (`home.json` → `public/assets/aset*.webp`, the LCP area) uses the same third-party shots (`aset.webp`, `aset2.webp` are byte-identical to `featuredWork/`).
- `constants/legal.ts:253-256` (Credits) states: *"All projects, images and videos on the Works pages are our own work"*. The Third-party imagery credit covers only the "Our Approach" section. The homepage "Featured works" block therefore presents other people's work as Flucks' portfolio. **This is a trust (E-E-A-T) and copyright risk, beyond SEO.** See **Q2**.
- `home.json` `featuredWorks`, `faqs` and `techStack` are dead data (unused).

### Orphan / weakly linked pages (inbound internal links counted across all 27 pages)
| Page | Inbound | From |
|---|---|---|
| 5 core services | 26 | footer "What we build" on every page ✅ |
| `/services/ai-chatbot-development` | **4** | `/services` chips, `ai-automation`, 2 siblings |
| `/services/rag-development` | **4** | same pattern |
| `/services/workflow-automation` | **4** | same pattern |
| `/services/website-redesign` | **4** | `/services`, `web-development`, 2 siblings |
| `/services/website-maintenance` | **4** | same |
| `/services/web-development-company-india` | **4** | same |
| `/works/acure-xpress`, `/works/beyond-bell` | 2 | `/works`, previous case study |

They are not orphans in the strict sense, but they are 2 clicks deep and absent from the footer, the homepage and the case studies.

### Keyword cannibalisation
- **`/services/web-development`** ("Web Development *Company in India* & Worldwide") vs **`/services/web-development-company-india`** ("Web & App Development *Company in India*"): ⚠️ **same intent.** Also, the India page's offerings list is a generic all-services list. Fix: web-development becomes service-led ("custom web development services · Next.js"); the India page becomes "why hire an Indian development company / working with global clients".
- Overlap to watch: `ai-automation` vs `workflow-automation` (the parent's title includes "Workflows"). Differentiate with "n8n" and workflow-tool intent on the child.

---

## 0.8 Images and accessibility

| Item | Status | Location |
|---|---|---|
| `next/image` | ✅ used almost everywhere | |
| Plain `<img>` | ⚠️ tech-stack marquee (`components/home/tech-stack-marquee.tsx:11`, lazy, fine for logos) |
| LCP image | ✅ hero carousel `priority={idx < 2}` (`components/home/hero-carousel.tsx:52`); case-study hero `priority`; works grid first 3 `priority` |
| Generic alts | ⚠️ "Project preview" ×5 (`home.json` heroSlider) · "Featured Project" (`our-works.tsx:45`) · "Image 1–6" (`components/ui/3d-marquee.tsx:67`, 24 imgs) · "Discovery Wireframe/Data/Process", "Conversion Statistics" (`our-approach.tsx:77-242`) · "Office Culture", "Team Collaboration" (`about/Mission.tsx:58,77`), "Team" (`about/ProjectCTA.tsx:45`) · parallax alts = placeholder titles |
| Duplicated marquee rows | ⚠️ `InfiniteMarquee` renders items **×4** (`components/ui/infinite-marquee.tsx:23`) → 60 logo images and 60 brand names, none `aria-hidden`. The hero carousel duplicates **are** `aria-hidden` ✅. The 3D marquee repeats 6 images ×4 and none are hidden. |
| Home page | 125 `<img>` in SSR HTML, 291 KB HTML |

---

## 0.9 Trust / E-E-A-T

| Signal | Status |
|---|---|
| Testimonials | ✅ 3 named client quotes (`constants/reviews.ts`, also per-project in `projects.ts`): Vikash Kumar (Urban Guest), Tanmay Kumar (Dreamblend), Atul. Flenzo: Aryan Raj. ⚠️ VideoLab quote is unnamed ("Project Team"); ⚠️ the reviews card gives Atul the designation "Project Team". |
| Founder | ✅ About page quote from "Masum Ahmad Raza, Co-founder, NIT Durgapur" (`constants/about.ts:67-73`). No other founder named ("Co-founder" implies at least one more). |
| Team section | Hidden. `constants/about.ts:74-111` holds **template people** (Alex Morgan, Sarah Chen…, socials `#`). Must never be shown; to be replaced by the owner-data file. |
| About metrics | ⚠️ **"50+ projects delivered, 3+ years, 10+ releases, 24/7 support"** (`about.ts:41-46`) are rendered live. The works list holds 8 projects (2 unfinished). These are unverified claims. **Owner must confirm or I hide them** (Q3). |
| Awards | ✅ commented out (were fake: Awwwards/FWA/Webby) |
| Address / city | ⚠️ only "India — Working globally". No city. |
| Phone / WhatsApp | ❌ commented out in `lets-connect.tsx` (number present in a comment) |
| Email | ✅ contact@flucks.in |
| Pricing / cost | ❌ none; the FAQ says "depends on scope" |
| Company details | `/legal` names the operator (from `constants/legal.ts`); no registered entity details seen |
| Social `sameAs` | ⚠️ LinkedIn is a **personal** profile and X is a personal handle. A company LinkedIn page would be a stronger `sameAs`. |
| About page content | Hero ("About us."), mission paragraph, metrics, 4 capability cards, an empty "Awards" heading block, founder quote, CTA. ~280 words. No team, no story, no location. |

---

## 0.10 Performance (no Lighthouse run yet; baseline will be captured before Phase 1)

- **Initial JS (gzip, all scripts referenced by the HTML):** home **341 KB** (22 files); other pages 266–272 KB. Next 16 no longer prints First Load JS. These figures come from `.next/server/app/*.html`.
- **`"use client"` sprawl:** the header, **footer**, **ServicesHero, ServiceBlock, ServicesCTA**, **all About components** (Hero, Mission, ServicesGrid, ProjectCTA), works grid, background lines, and the entire home sections are client components. The footer is a client component on every page solely for the wordmark scroll effect; it could be split into a server footer plus a client wordmark leaf.
- ✅ Home below-the-fold sections already use `next/dynamic` (`components/home/lazy-sections.tsx`), but SSR is still on, so they still hydrate on load.
- `SitePreloader` overlay (`components/site-preloader.tsx`, 2.5 s fallback) covers first paint on the first visit of a session. It can delay LCP as Lighthouse measures it. This is a design feature, so it stays; I'll only measure it.
- Home HTML is 291 KB (×4 marquees, 15 parallax cards, 24 3D-marquee images, hidden mobile/desktop duplicates).
- Fonts ✅ (`next/font/local`, swap, only Geist preloaded). Images ✅ AVIF/WebP via `next.config.ts`. No third-party scripts (no analytics). ✅

---

## 0.11 Internationalisation
✅ `<html lang="en">`; `og:locale=en_IN` (acceptable; it describes the content locale, not the target market); no hreflang, which is correct for a single-language site. Nothing is wrong. Optional: `en` is fine as it stands, and I'll leave `en_IN` as is.

---

# 0.12 Prioritised issues

### Critical
1. **Canonical / sitemap / robots point at `flucks.in`, which 307-redirects to `www`** (0.2). Every page's canonical targets a redirect, and the redirect is temporary.
2. **Homepage "Featured works" and hero carousel show third-party designs as Flucks work**, under placeholder names, which contradicts the Credits page (0.7).
3. **Lint is broken** (`next lint` was removed in Next 16; the eslint config crashes), so rule 8 can't be met until it is fixed (0.1).

### High
4. Cannibalisation: `web-development` vs `web-development-company-india` (0.7).
5. Placeholder case studies indexed and in the sitemap (`acure-xpress`, `beyond-bell`).
6. Specialist service pages only 4 inbound links; not in the footer.
7. Service H1s and copy lack primary keywords ("MVP development company", "agency", "India", "n8n"); service pages carry only about 300–440 words of unique copy.
8. Missing spaces in H1/H2 text (`/` H1, "OurWorks", "Let'sConnect", "Clients ship it.Then…").
9. 15 placeholder project names as H2s (home has 21 H2s).
10. Sitemap `lastModified` = build time for every URL.
11. Unverified About metrics (50+ projects etc.) rendered live.
12. Broken "Preview site" links: VideoLab → google.com, Flenzo → the Registration site.

### Medium
13. 15 meta descriptions over 160 characters; 2 too short (in-progress works).
14. Cloudinary categories leak into titles ("Ios Development", "Value & Information", "Product and Solution").
15. Generic alt text (Image 1–6, Project preview, Featured Project, Office Culture…).
16. Marquee duplicates (×4) not `aria-hidden`; 3D marquee repeats.
17. `/services` and `/works` H1s are "Our Services" / "Our Works".
18. "HealthCore" placeholder label on the Dreamblend image (home).
19. No hub/intent pages (pricing, process, locations, blog). Case studies are thin, and their metrics are not results.
20. `areaServed` = "Worldwide" instead of the target markets; `sameAs` uses personal profiles.
21. No visible breadcrumbs on case studies; no BreadcrumbList on `/about` and `/works`; no FAQPage on the home FAQ.

### Low
22. 404 inherits the root canonical. It already has a 404 status and matches the design; it links to `/` and `/works` but not to `/services`.
23. Footer label H3s ("The Good/Boring/Cool") on every page; metric numbers as H3s on About.
24. `Host:` line in robots; multiple-lockfile build warning; dead data in `home.json`.
25. Client-component sprawl (footer, services, about).

---

# Proposed plan (maps to your phases)

| # | Change | Files | Design risk & mitigation |
|---|---|---|---|
| **P1.0** | Fix lint: `eslint.config.mjs` → import `eslint-config-next` flat config directly; `"lint": "eslint ."`; add `turbopack.root`. Fix any lint errors that surface (code-only). | `eslint.config.mjs`, `package.json`, `next.config.ts` | none |
| **P1.0b** | **Baseline**: Playwright screenshots (1440 & 390) of `/`, `/services`, `/services/mvp-development`, `/works`, `/works/dreamblend`, `/about` + Lighthouse (via `npx lighthouse`, a temporary download, not a project dependency; OK?) | `scripts/` (not shipped) | none |
| P1.1 | `SITE_URL` stays in `constants/site.ts` (already the single source); default → `https://flucks.in`; correct the comment. (I'll keep its current location rather than move it to `lib/site.ts`, to avoid churning ~8 imports. Say if you want it moved.) | `constants/site.ts` | none |
| P1.2 | www→apex **301** (`permanent: true` emits 308, which Google treats the same. Need a literal 301? Then I'd use `statusCode: 301`.) in `next.config.ts` `redirects()` with `has: host www.flucks.in`, preserving path and query. **Ships only after Vercel's primary is switched (Q1).** | `next.config.ts` | none visual; outage risk handled by ordering |
| P1.4 | 404: no canonical; add a link to `/services` in the hero (same button style as the existing two links) | `app/not-found.tsx`, `components/not-found-hero.tsx` | one extra pill button next to the existing ones. Small visible change: OK? |
| P1.6 | Sitemap: an explicit `updatedAt` on every data entry (service pages, projects, legal docs, new pages, blog posts) is the source of `lastModified`. Git dates aren't reliable on Vercel, which builds from a shallow clone where every file shows the latest commit. In-progress works are excluded. | `app/sitemap.ts`, `constants/*` | none |
| P1.7 | Robots: drop `host` | `app/robots.ts` | none |
| P1.8 | `status: 'published' \| 'in-progress'` replaces `IN_PROGRESS_PROJECTS`; in-progress → `robots: {index:false, follow:true}`, no CreativeWork schema, not in sitemap | `constants/projects.ts`, `app/works/[slug]/page.tsx`, `app/sitemap.ts` | none (the visible "in development" state stays) |
| P1.9 | Replace the third-party parallax/hero images (Q2). Recommended: fill the 15 parallax cards and 5 hero slides with **real Flucks screens** from `public/assets/workAsset/` (19 images across 6 shipped projects), titles = real project names, links = the real case studies. Same component, same card size and cropping (`object-cover object-left-top`). | `app/page.tsx`, `constants/home.json` | Images change (intended); layout identical. 15 cards from 19 screens means no repeats. Phone-portrait screens cropped into 30rem×24rem landscape cards may look different → I'll show you screenshots before committing. |
| P1.10 | Fix "Preview site" links: VideoLab → hide the button until a real URL exists (override in `projects.ts`); Flenzo → `smart-routing-system.vercel.app`? (**Q5**) | `constants/projects.ts` | none |
| **P2.1** | Keyword map (below): rewrite `metaTitle`, `metaDescription` (140–160), `headline` (H1) and `intro` per page; resolve the web-dev/India cannibalisation; add "agency"/"company" naturally; descriptions trimmed. | `constants/service-pages.ts`, `constants/services.ts`, `constants/site.ts`, `app/*/page.tsx` | H1 text length changes → line breaks in the large serif H1s change. I'll keep H1s at a similar length to today. |
| P2.1b | Add **one new "overview" copy block** per service page (≈300–500 words: who it's for, what's included, engagement, why Flucks) using the existing section styles (`font-serif` H2 + `text-zinc-400` paragraphs, same `container` and `Reveal`). Brings pages to ~900–1,100 words. | `app/services/[slug]/page.tsx`, `constants/service-pages.ts` | new section on 11 pages, built only from existing classes. Visual addition (intended content). |
| P2.2 | `{" "}` between the spans in the home H1, "Our Works", "Let's Connect", and the reviews headline. Parallax `<h2>` → `<h3>` (same classes). Footer column labels `<h3>` → `<p>` (same classes). About metric values `<h3>` → `<p>` (same classes). `/services` H1 "Our Services" and `/works` H1 "Our Works": keep the visible text, add an `sr-only` keyword suffix? **No**: hidden keyword text is risky. Instead I propose a visible text tweak only via the subtitle/intro, and keep the H1 as is. | listed components | zero visual change (same classes, whitespace collapses) |
| P2.3 | Descriptive alts; `aria-hidden` on marquee copies 2–4 (wrapper per copy, so no layout change: `display: contents`); 3D-marquee and Our Approach decorative images → `alt=""` (they are credited third-party inspiration, so they should not be indexed as our content) | `infinite-marquee.tsx`, `3d-marquee.tsx`, `our-approach.tsx`, `about/*`, `home.json` | none |
| P2.4 | Footer: add the 6 specialist services + new hub pages to the "What we build" row (same link style; the row wraps to 2 lines on desktop). Related-services block already exists ("More from Flucks"); related case studies already exist ("Selected work"); rename the anchors to be descriptive. Visible breadcrumbs on case studies, inside the existing top bar (replacing "Case study 01 / 08" on the left? or added above it), to be decided with screenshots. | `site-footer.tsx`, `app/works/[slug]/page.tsx` | footer row grows (intended). Breadcrumb placement: I'll show options. |
| **P3** | Mostly done already. Changes: `areaServed` → India, AE, GB, EU, US; Organization `logo`; `sameAs` from the owner-data file; FAQPage on the home FAQ; BreadcrumbList on `/about` and `/works`; no CreativeWork for in-progress work; `BlogPosting` for posts; `scripts/check-jsonld.mjs` (Node, no deps) parses all JSON-LD from `.next/server/app/**/*.html`. | `lib/structured-data.ts`, pages, `scripts/` | none |
| **P4** | New pages (all built from the service-page template sections, so no new visual language): `/hire-developers-india`, `/mvp-development-company-dubai`, `/software-development-agency-europe` (one EU/UK page; separate DE/UK pages only if you can give genuinely different facts), `/process`, `/mvp-development-cost` (numbers hidden until filled), `/blog` + 6 draft posts. `/services` hub: already lists every service; enrich its copy. **`/industries/*`: recommend skipping.** Each industry has only 1 shipped project (hospitality → Urban Guest; wellness → Dreamblend), which would make thin pages. | `app/(new routes)`, `content/` | new pages only |
| P4.3 | **Blog without MDX deps**: posts as typed TS/Markdown-ish data rendered by a small server component (headings, paragraphs, lists, links). Avoids adding `@next/mdx` + loaders. If you prefer MDX, it needs `@next/mdx @mdx-js/loader @mdx-js/react` (rule 5: asking). `draft: true` posts are excluded from build, sitemap and listing. | `content/blog/*.ts`, `app/blog/**` | new pages |
| P4.4 | Case-study template: add Tech stack, Process and Related work sections, all data-driven and hidden when empty; same components as today. | `app/works/[slug]/page.tsx`, `constants/projects.ts` | new sections appear only when data is filled |
| **P5** | `content/owner-data.ts`: testimonials, team, contact (city, WhatsApp, hours, time zones), pricing, client logos, company LinkedIn. All `TODO(owner)`; components render `null` when empty. About metrics move here (Q3). | new | nothing renders until filled |
| **P6** | Server-component the footer shell (client wordmark leaf), and the static parts of the services and about components; `aria-hidden` marquee copies (smaller a11y tree); measure the preloader's LCP impact and report it (no change without asking). | components | Risk: hydration/animation timing. Each split verified against the baseline screenshots plus a manual animation check. |
| **P7** | As specified: screenshots diff, curl checks, JSON-LD script, TODO grep, Lighthouse, `SEO_CHANGES.md`, `OWNER_TODO.md`. | | |

### Draft keyword map (refined from your proposal)
| Route | Primary | H1 direction |
|---|---|---|
| `/` | web, app & AI development agency India | keep "Web, app & AI products. Built with precision." visually; strengthen the subtitle to "…development agency in India for startups worldwide". Title: *Flucks: Web, App & AI Development Agency in India* |
| `/services/mvp-development` | MVP development company India | "MVP development for startups, from idea to launch." |
| `/services/web-development` | custom web development services (Next.js) | "Custom web development, engineered from scratch." |
| `/services/web-development-company-india` | web development company in India (offshore intent) | "A web and app development company in India, built for global teams." + copy on time zones, contracts, IP, cost |
| `/services/mobile-app-development` | mobile app development company India | "Mobile app development: iOS, Android, Flutter and React Native." |
| `/services/ai-automation` | AI integration & automation agency | "AI integration and automation that does the work." |
| `/services/ai-chatbot-development` | AI chatbot development company | "Custom AI chatbots that actually know your business." |
| `/services/rag-development` | RAG development services | "RAG development: AI that answers from your own data." |
| `/services/workflow-automation` | n8n workflow automation agency | "n8n and AI workflow automation for busy teams." (**Q6**: do you actually build with n8n? It's in the homepage tech stack.) |
| `/services/product-design` | UI/UX design agency India | "UI/UX and product design that feels effortless." |
| `/services/website-redesign` | website redesign services | keep, add keyword |
| `/services/website-maintenance` | website maintenance services | keep, add keyword |
| `/services` | web & app development services | H1 "Our Services" kept; intro paragraph carries the keyword |
| `/works` | web & app development case studies / portfolio | H1 "Our Works" kept; add an intro line |

---

# Content I need from you (owner)

1. **Q1 – Domain:** go with **apex `flucks.in`** (you change Vercel's primary domain at deploy time) or keep **www** (no hosting change)? Also: is `NEXT_PUBLIC_SITE_URL` set in Vercel, and which branch or commit is production deployed from?
2. **Q2 – Homepage third-party images:** OK to replace the 15 parallax cards and 5 hero slides with real project screens (recommended)? Or remove the parallax section? Or keep the images but present them as decorative (no titles or links)?
3. **Q3 – About metrics:** are "50+ projects delivered", "3+ years", "10+ releases" and "24/7 support" true? If not, give real numbers or I hide the strip.
4. **Q4 – Facts for location pages:** do you have actual clients in the UAE, UK/EU or US? Arabic/RTL capability? Typical working-hour overlap you'll commit to? Contract and IP terms (you already state "client owns code after payment, NDA available": confirm)? Invoicing currencies?
5. **Q5 – Links:** the correct live URLs for Flenzo and VideoLab (or "none"). The Cloudinary `link` for VideoLab is google.com.
6. **Q6 – n8n:** confirm you build n8n workflows (to target "n8n agency").
7. **Pricing:** example ranges for MVPs, websites, apps, chatbots (INR/USD/AED/EUR), fixed vs monthly. Hidden until filled.
8. **Contact:** city, WhatsApp number (one is commented out in `lets-connect.tsx`, so tell me whether to use it), business hours.
9. **Team/founders:** names, roles, photos, LinkedIn. The "Co-founder" title implies more than one founder.
10. **Testimonials:** the full name and role for the VideoLab quote (currently "Project Team") and Atul's role. Any client logos you have permission to show.
11. **Company LinkedIn / X pages** (for `sameAs`), if they exist.
12. **Cloudinary categories:** "Ios Development", "Value & Information" and "Product and Solution" show up in titles. Fix them in Cloudinary, or let me add per-project overrides in `projects.ts`?
13. **Blog MDX vs TS data** (P4.3) and **`npx lighthouse`** for measurement (temporary download, not a project dependency).
