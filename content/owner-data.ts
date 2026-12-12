// Facts only the owner can supply. Everything here starts empty, and the site renders nothing
// for an empty entry: no placeholder text, no fake numbers. Fill an entry in and its section
// appears on the next deploy. Never add anything here that isn't true and verifiable.

/** A price band on the MVP cost guide (/mvp-development-cost). */
export interface CostTier {
    /** e.g. "Focused MVP" */
    name: string;
    /** Who it suits, one sentence */
    description: string;
    /** Display price, e.g. "From $8,000" or "₹4–6 lakh". Leave the tier out until you have a real number. */
    price: string;
    /** e.g. "6–8 weeks" */
    timeline: string;
    includes: string[];
}

// TODO(owner): add real price bands, e.g.
// { name: "Focused MVP", description: "One platform, the core user journey, simple admin.",
//   price: "From $X", timeline: "6–8 weeks", includes: ["Design", "Web app", "Launch support"] },
export const MVP_COST_TIERS: CostTier[] = [];

/** A short note shown under the price bands, e.g. currency or what's excluded. */
// TODO(owner): e.g. "Prices in USD, excluding third-party costs such as hosting and AI usage."
export const MVP_COST_NOTE = "";
