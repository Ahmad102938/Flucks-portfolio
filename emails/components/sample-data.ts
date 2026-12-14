// Fictional leads for the React Email preview (npm run email:dev) and the template tests.
// "full" fills every field and every optional section; "minimal" has only the required fields,
// which proves the hidden-when-empty logic.
import type { Lead, Tracking } from "@/lib/contact/lead";
import { getEmailConfig, type EmailConfig } from "@/lib/email/config";
import { relatedWork } from "@/lib/email/related-work";

// The preview server serves emails/static at /static; it links to public/email and public/assets
const PREVIEW_ASSETS = "/static";

export const sampleLead: Lead = {
    name: "Ada Lovelace",
    email: "ada@analytical.engine",
    phone: "+447911123456",
    country: "United Kingdom",
    projectType: "AI Automation",
    numberOfPages: "5-10",
    budget: "$5k - $10k",
    message:
        "We run a small logistics team and spend hours copying order emails into our tracker.\nCould an AI workflow read them, update the sheet and flag anything urgent?\n\nHappy to share sample emails.",
    preferredResponseMethod: "email",
    timeline: "Within 1 month",
};

export const minimalLead: Lead = {
    name: "Sam",
    email: "sam@example.com",
    phone: "",
    country: "",
    projectType: "Others",
    numberOfPages: "",
    budget: "",
    message: "",
    preferredResponseMethod: "email",
    timeline: "",
};

const base = getEmailConfig({
    NEXT_PUBLIC_BOOKING_URL: "https://cal.com/masum-ahmad-raza-p1p8jm/intro",
    COMPANY_CITY: "Kolkata",
});

export const fullConfig: EmailConfig = {
    ...base,
    assetBaseUrl: PREVIEW_ASSETS,
    founder: { ...base.founder, photoUrl: `${PREVIEW_ASSETS}/assets/team/masum.jpeg` },
};

export const minimalConfig: EmailConfig = {
    ...base,
    assetBaseUrl: PREVIEW_ASSETS,
    bookingUrl: null,
    city: null,
    founder: { name: null, title: null, linkedin: null, photoUrl: null },
};

export const sampleRefId = "FLK-261214-7Q2K";
export const sampleSubmittedAt = new Date("2026-12-14T05:30:00Z");

export const sampleTracking: Tracking = {
    sourcePage: "https://flucks.in/services/ai-automation?utm_source=linkedin&utm_medium=social&utm_campaign=launch",
    referrer: "https://www.linkedin.com/",
    utmSource: "linkedin",
    utmMedium: "social",
    utmCampaign: "launch",
    utmTerm: "",
    utmContent: "founder-post",
};

export const emptyTracking: Tracking = {
    sourcePage: "",
    referrer: "",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
};

export const sampleRelated = relatedWork(sampleLead.projectType, base.siteUrl);
