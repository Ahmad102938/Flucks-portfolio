// Facts only the owner can supply. Every list here is safe to leave empty: the site renders
// nothing for an empty entry, with no placeholder text and no made-up numbers. Fill an entry in
// and its section appears on the next deploy.
//
// Rule for everything in this file: only what's true and verifiable. Real clients, real quotes
// you have permission to use, real people, real numbers. Never search-engine "review" markup.

// ---- Testimonials -----------------------------------------------------------------------------

export interface Testimonial {
    /** Without quotation marks; the design adds them */
    quote: string;
    name: string;
    /** Role and company, e.g. "Founder, Urban Guest Pune". "" hides the line. */
    role: string;
    /** The case study it belongs to (slug under /works). Shown at the end of that case study. */
    project: string;
    /** Shown in the /works reviews panel (exactly three are used, in this order) */
    featured: boolean;
    /** Star rating the client gave, 1 to 5, or null if they didn't rate */
    rating: number | null;
}

export const TESTIMONIALS: Testimonial[] = [
    {
        project: "urban-guest",
        featured: true,
        rating: 5,
        name: "Vikash Kumar",
        role: "Founder, Urban Guest Pune",
        quote: "I had a clear idea of what I wanted for Urban Guest, and Flucks turned it into something even better. They listened, asked the right questions, and stayed involved at every step. The website feels welcoming and trustworthy, which matters a lot when people are looking for a place to live. It’s been a genuine pleasure working with them.",
    },
    {
        project: "dreamblend",
        featured: true,
        rating: 5,
        name: "Tanmay Kumar",
        role: "Founder, Dreamblend (Nemnite Studios)",
        quote: "Working with Flucks on Dreamblend was one of the best decisions I made for this project. I came to them with a very personal idea: an app that helps people fall asleep faster, shaped by my own struggle with insomnia. They understood the vision from day one. Flucks managed every part of Dreamblend with clear communication and structure, designed a calm, creative bedtime experience, and built it with real technical skill, so the app runs smoothly offline and launched without a hitch. I highly recommend them.",
    },
    {
        project: "music-streaming",
        featured: true,
        rating: 5,
        name: "Atul",
        // TODO(owner): Atul's role and company (shown under the quote); was "Project Team" on /works
        role: "",
        quote: "The moment it clicked for me was watching a group at a lounge send a birthday shout-out to their friend, then cheer when her song came on a few minutes later. That’s exactly what I’d imagined, and Flucks made it real. They never treated this like just another project. They asked questions I hadn’t thought of, pushed back when something wouldn’t work for users, and kept me updated without me having to chase them. The app feels simple, but I know how much went into making song requests, the queue, and DJ gifting all work live. I’m genuinely grateful I found this team.",
    },
    {
        project: "flenzo",
        featured: false,
        rating: null,
        name: "Aryan Raj",
        role: "Independent Entrepreneur",
        quote: "Flucks turned a complex AI dispatch system into a clean, intuitive product, with organised project management, standout creative design, and the technical skill to make every role and workflow run smoothly.",
    },
    {
        project: "videolab",
        featured: false,
        rating: null,
        // TODO(owner): the name of the person who gave this quote, and their role
        name: "Project Team",
        role: "VideoLab",
        quote: "Honestly, I wasn’t sure multi-speaker AI podcasts could sound this natural, until Flucks built VideoLab. They took on a technically demanding idea, using Amazon Polly to generate conversations between multiple synthetic voices alongside avatar video creation, and made it feel effortless for the user. What impressed me most was how they solved problems before I even noticed them. Sharp engineering, thoughtful design, and a team that cares about getting it right.",
    },
];

/** Short video testimonials for the parked "Loved by Builders" section on /works */
export interface VideoTestimonial {
    /** e.g. "/assets/testimonials/vikash.mp4" */
    videoSrc: string;
    videoThumbnail?: string;
    name: string;
    role: string;
}

// TODO(owner): add real video testimonials here (none yet)
export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [];

export const testimonialFor = (projectSlug: string) => TESTIMONIALS.find((t) => t.project === projectSlug) ?? null;

// ---- Team ---------------------------------------------------------------------------------------

export interface TeamMember {
    name: string;
    role: string;
    /** A real photo in /public, e.g. "/assets/team/masum.jpeg" */
    image: string;
    socials: { linkedin?: string; twitter?: string; github?: string };
}

// TODO(owner): add the real team (name, role, photo). The "Our Members" section on /about
// appears as soon as this list has at least one person.
export const TEAM: TeamMember[] = [];

// ---- Awards & recognition -----------------------------------------------------------------------

export interface Award {
    year: string;
    title: string;
    organization: string;
    description: string;
}

// TODO(owner): real awards, nominations or features only. Listed on /about when not empty.
export const AWARDS: Award[] = [];

// ---- Client logos -------------------------------------------------------------------------------

export interface ClientLogo {
    name: string;
    /** A logo file in /public you have permission to use, ideally a white or monochrome SVG */
    src: string;
    /** Optional link to the case study, e.g. "/works/urban-guest" */
    href?: string;
}

// TODO(owner): logos of clients who agreed to be listed. Shown on /works when not empty.
export const CLIENT_LOGOS: ClientLogo[] = [];

// ---- Contact & company details -----------------------------------------------------------------
// Used in the contact section and in the structured data search engines read. Leave a field ""
// until it's real; empty fields are simply left out.

export const CONTACT = {
    /** International format, e.g. "+91 98765 43210" */
    // TODO(owner): a phone number for enquiries, if you want one listed
    phone: "",
    /** International format; shown as a WhatsApp link in the contact section */
    // TODO(owner): confirm the WhatsApp number. "+91 9278388499" was in a commented-out block
    // in components/ui/lets-connect.tsx; it isn't published until it's entered here.
    whatsapp: "",
    // TODO(owner): where Flucks is registered or based, e.g. city "Pune", region "Maharashtra"
    city: "",
    region: "",
    postalCode: "",
    streetAddress: "",
};

/** The company's own profiles (not personal ones), for search engines' "sameAs" */
export const COMPANY_PROFILES = {
    github: "https://github.com/Flucks-Hub",
    // TODO(owner): company pages, once they exist
    linkedin: "",
    x: "",
    instagram: "",
    /** e.g. a Clutch, GoodFirms or Google Business Profile listing */
    directory: "",
};

// ---- MVP cost guide -----------------------------------------------------------------------------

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
