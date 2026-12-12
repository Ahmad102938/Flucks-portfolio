// When each standalone page's content last changed (YYYY-MM-DD). The sitemap reports these as
// lastmod, so search engines recrawl what actually changed. Bump a date when you edit that page.
// Service pages, case studies and legal documents carry their own dates in their data files.

export const PAGE_UPDATED_AT = {
    home: "2026-12-12",
    about: "2026-12-12",
    services: "2026-12-12",
    works: "2026-12-12",
} as const;
