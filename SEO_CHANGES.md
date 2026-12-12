# SEO overhaul: what changed

Branch `seo/overhaul`, on top of `b0d8e12`. The design and animations are unchanged
except where listed under "Visible changes". The full audit that started this work is in
`SEO_AUDIT.md`; the manual steps that remain are in `OWNER_TODO.md`.

## Results

Lighthouse, mobile, median of 3 runs on local production builds. "Before" is `b0d8e12`, the
state before this branch; "after" is the final commit.

| Page | Performance | Accessibility | Best practices | SEO | LCP |
|---|---|---|---|---|---|
| Home | 79 → 81 | 93 → 96 | 100 → 100 | 100 → 100 | 5.3 s → 4.8 s |
| /services/mvp-development | 91 → 92 | 96 → 96 | 100 → 100 | 100 → 100 | 3.4 s → 3.3 s |
| /works/dreamblend | 91 → 92 | 96 → 96 | 100 → 100 | 100 → 100 | 3.4 s → 3.4 s |
| /about | 90 → 91 | 94 → 96 | 100 → 100 | 100 → 100 | 3.5 s → 3.5 s |

Total blocking time stays under 10 ms and layout shift at 0 on every page. Lighthouse's SEO
score was already 100 because it only checks basic tags; the problems it can't see are what
this branch fixes:

| | Before | After |
|---|---|---|
| Canonical domain | Canonicals said flucks.in, the site redirected flucks.in → www (307) | flucks.in serves the site; www → flucks.in is a single 301 |
| Sitemap | 27 URLs, all redirecting (apex → www) and all dated with the build time, including 2 unfinished case studies | 30 URLs that each return 200, dated by their last real change |
| Unfinished case studies | Indexed | `noindex, follow` and out of the sitemap |
| Pages competing for the same search | /services/web-development and the India page | Each page targets one search |
| Pages with one H1 and unique 140–160 character descriptions | Some | All 30 |
| Structured data | Organization, Service, FAQ on some pages | Every page, checked by `npm run validate:jsonld` |
| Invented content in the codebase | Fake testimonials and team members (unrendered) | None |

## Phase 1: technical foundation

- `019e607` flucks.in is the one canonical host. `next.config.ts` 301-redirects www to it,
  keeping path and query; Vercel's domain settings were switched to match. `robots.txt` lost its
  non-standard `Host` line.
- `6d10403` The sitemap uses each page's real last-change date. Case studies marked
  in-progress (`PROJECT_STATUS` in `constants/projects.ts`) are `noindex, follow` and left out.
  The 404 page is `noindex` with no canonical and links to /services. Project links that were
  placeholders are hidden.
- `effd9c8` The home page showed third-party mockups; it now shows real Flucks project screens
  with accurate alt text.
- `9e65972` Linting works again on Next 16 (`npm run lint`), with its errors cleared.
- `3896dcb` `scripts/visual-diff.py` compares screenshots, used after every phase.

## Phase 2: on-page

- `06b1e70` Keyword-led titles, descriptions and H1s on every page. Each service page targets
  one search (for example "MVP development company in India", "RAG development services",
  "n8n workflow automation agency") and gained an overview section of 300–400 words.
- `c42380c` Headings read correctly ("Our Works", not "OurWorks"); text that was a heading only
  for its styling is now a paragraph with the same classes. One H1 per page.
- `3414719`, `1b13019` Accurate alt text, decorative and repeated images hidden from screen
  readers, contact form fields named.
- `65b30c6` Every service page is linked from the footer.
- `f357e9f` Case studies have a visible breadcrumb, like the service pages.

## Phase 3: structured data

- `dafdf36` The home FAQ has FAQPage markup. Its answers were only added to the page when a
  question was opened, so search engines never saw them; they're now always in the HTML,
  collapsed when closed.
- `1c23e7d` `areaServed` lists India, the UAE, the UK, the EU and the US; every page has
  breadcrumb markup.
- `d90feef` `npm run validate:jsonld` checks every page in the sitemap of a running build.

## Phase 4: new pages

- `703dcd2` Three specialist pages: web and app development for Dubai and the UAE (English and
  Arabic), a software development partner for the UK and Europe, and hiring dedicated
  developers in India. Each says Flucks is based in India. Copy that implied existing clients in
  those regions now describes working with them instead.
- `fe77bfa` `/mvp-development-cost` (what drives the cost, how we estimate; price bands appear
  once real numbers are added) and `/process`.
- `08e0ed8` A blog with six draft posts. Drafts only show in development; production has no
  draft pages, links or sitemap entries until a post is published.
- `6094642` The service page sections are shared components, so the new pages match the design.
- `27f9917` A case study template and publishing steps in `constants/projects.ts`.
- `75b6b9b` Search descriptions for the legal pages.

## Phase 5: owner data

- `cba0ffa`, `583e4b3`, `3a7bdc0`, `90200d6`, `d4f4065` `content/owner-data.ts` holds every
  fact only the owner can supply: testimonials, team, awards, client logos, contact details,
  company profiles and MVP price bands. Empty entries render nothing. The five real client
  quotes are stored once. Invented testimonials and team members were deleted.
- `04a901b` Contact details and profiles feed the Organization markup.

## Phase 6: performance

- `27fb520` Every page was downloading the full copy of all service pages as JavaScript because
  the footer imported it for 14 names. Names and slugs moved to `constants/service-index.ts`.
- `0979249` The hero carousel loads the images actually on screen first.
- `c4507f4` Tech stack logos stored up to 2400 px tall are now 144 px (3x their display size).

## Visible changes

Everything else is markup, metadata or data. These are the changes a visitor can see:

- New pages: three location pages, `/mvp-development-cost`, `/process` (the blog appears once a
  post is published).
- Home: real project screens instead of mockups; the hero subtitle now says what Flucks is.
- Service pages: rewritten headlines and intros, a new overview section, "Related services".
- Case studies: breadcrumb in the top bar, corrected category names.
- About: real project images in the Mission section.
- Footer: links to every service page, Process and MVP Cost.
- Contact section: "Working" instead of "Visit us".

## How to check it yourself

```
npm run build && npm start      # production build on port 3000
npm run validate:jsonld         # structured data on every sitemap page
npm run lint
python3 -I scripts/visual-diff.py <before-dir> <after-dir>
```
