// Site-wide facts used by metadata, the sitemap, sharing previews and the legal pages.

/**
 * Public address of the site: the single source for metadataBase, canonicals, Open Graph URLs,
 * the sitemap, robots.txt and JSON-LD. A domain move only changes this value (or the
 * NEXT_PUBLIC_SITE_URL environment variable, e.g. for staging).
 *
 * It must be the host Vercel serves as primary, or every canonical points at a redirect.
 * www.flucks.in 301-redirects here (next.config.ts).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://flucks.in").replace(/\/$/, "");

/** The www host that permanently redirects to SITE_URL */
export const WWW_HOST = "www.flucks.in";

export const SITE_NAME = "Flucks";
export const SITE_TAGLINE = "Engineering With Taste, Built to Innovate.";
/** Home page title in search results and the default browser tab title */
export const SITE_TITLE = "Flucks | Web, App & AI Development Studio · India & Worldwide";
export const SITE_DESCRIPTION =
    "Flucks is a team of designers and engineers building websites, web apps, mobile apps, MVPs and AI automation for startups and businesses in India and worldwide.";

export const CONTACT_EMAIL = "contact@flucks.in";
export const LOCATION = "India — Working globally";
