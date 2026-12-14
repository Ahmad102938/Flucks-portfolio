import { ABOUT_CONTENT } from "@/constants/about";
import { socialLinks } from "@/constants/footer";
import { SITE_URL } from "@/constants/site";
import { bookingPageUrl, calLinkFrom } from "@/lib/booking/cal";

/**
 * Everything the contact emails need that isn't the lead itself, in one place.
 * Each value comes from an environment variable, else from the site's own content (about page,
 * footer), else it stays null and the section that needs it doesn't render.
 */
export type EmailConfig = {
    /** Sender of the visitor's confirmation */
    from: string;
    /** Sender of the team's lead alert */
    leadFrom: string;
    /** Where the visitor's replies go */
    replyTo: string;
    /** Team inbox for lead alerts */
    leadTo: string;
    bookingUrl: string | null;
    responseTime: string;
    founder: { name: string | null; title: string | null; linkedin: string | null; photoUrl: string | null };
    city: string | null;
    siteUrl: string;
    /** Base for absolute image URLs (logo, photo) */
    assetBaseUrl: string;
    socials: { linkedin: string | null; github: string | null };
};

type Env = Record<string, string | undefined>;

const value = (raw: string | undefined) => {
    const v = raw?.trim();
    return v ? v : null;
};

/** Only http(s) URLs: anything else (javascript:, typos) is treated as unset */
const url = (raw: string | undefined | null) => {
    const v = raw?.trim();
    if (!v) return null;
    try {
        const parsed = new URL(v);
        return parsed.protocol === "https:" || parsed.protocol === "http:" ? v : null;
    } catch {
        return null;
    }
};

const addressOf = (sender: string) => sender.match(/<([^>]+)>/)?.[1] ?? sender;

const social = (label: string) => url(socialLinks.find((s) => s.label === label)?.href);

export const getEmailConfig = (env: Env = process.env): EmailConfig => {
    const from = value(env.EMAIL_FROM) ?? "Flucks <contact@flucks.in>";
    const assetBaseUrl = (url(env.EMAIL_ASSET_BASE_URL) ?? SITE_URL).replace(/\/$/, "");
    const about = ABOUT_CONTENT.testimonial;
    const aboutPhoto = about.avatar ? `${assetBaseUrl}${about.avatar}` : null;

    return {
        from,
        leadFrom: `Flucks Leads <${addressOf(from)}>`,
        replyTo: value(env.EMAIL_REPLY_TO) ?? "contact@flucks.in",
        leadTo: value(env.LEAD_NOTIFICATION_TO) ?? value(env.EMAIL_TO) ?? "contact@flucks.in",
        // NEXT_PUBLIC_BOOKING_URL overrides; otherwise the Cal.com page (NEXT_PUBLIC_CAL_LINK)
        bookingUrl: url(env.NEXT_PUBLIC_BOOKING_URL) ?? bookingPageUrl(calLinkFrom(env.NEXT_PUBLIC_CAL_LINK)),
        responseTime: value(env.RESPONSE_TIME) ?? "1–2 business days",
        founder: {
            name: value(env.FOUNDER_NAME) ?? value(about.author),
            // The about page says "Co-founder, Flucks"; the sign-off adds ", Flucks" itself
            title: value(env.FOUNDER_TITLE) ?? value(about.role?.replace(/,\s*Flucks$/i, "")),
            linkedin: url(env.FOUNDER_LINKEDIN) ?? social("LinkedIn"),
            photoUrl: url(env.FOUNDER_PHOTO_URL) ?? url(aboutPhoto),
        },
        city: value(env.COMPANY_CITY),
        siteUrl: SITE_URL,
        assetBaseUrl,
        socials: { linkedin: social("LinkedIn"), github: social("GitHub") },
    };
};
