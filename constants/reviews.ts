// Content for the reviews section on /works (components/reviews-showcase.tsx).
// The headings live here; the three review cards are the testimonials marked `featured` in
// content/owner-data.ts, and the overall score is worked out from their ratings.
import { TESTIMONIALS } from "@/content/owner-data";

export type ReviewCard = {
    /** The review itself, without quote marks (they're added automatically) */
    quote: string;
    name: string;
    /** Role and company, e.g. "CMO, BrightPath" */
    designation: string;
    /** 1 to 5; halves are rounded to the nearest star. 0 = not rated (no stars shown). */
    rating: number;
};

export const REVIEWS_CONTENT = {
    // Section heading above the panel
    heading: "Loved by Builders",
    subheading: "Stories from the founders and teams we've helped scale.",

    // Headline inside the panel, one entry per line
    headline: ["Clients ship it.", "Then come back."],
    ctaLabel: "Start your project",
};

/** The three featured testimonials, as review cards. Empty if fewer than three are featured. */
export const REVIEW_CARDS: ReviewCard[] = (() => {
    const featured = TESTIMONIALS.filter((t) => t.featured).slice(0, 3);
    if (featured.length < 3) return [];
    return featured.map((t) => ({ quote: t.quote, name: t.name, designation: t.role, rating: t.rating ?? 0 }));
})();

const rated = REVIEW_CARDS.filter((card) => card.rating > 0);
/** Average of the featured ratings (one decimal) and how many there are; null when none are rated */
export const REVIEW_SCORE = rated.length
    ? { average: Math.round((rated.reduce((sum, card) => sum + card.rating, 0) / rated.length) * 10) / 10, count: rated.length }
    : null;
