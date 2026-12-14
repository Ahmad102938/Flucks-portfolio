/** Cal.com booking settings shared by the site's booking buttons and the emails. */

export const DEFAULT_CAL_LINK = "masum-ahmad-raza-p1p8jm/intro";
export const CAL_NAMESPACE = "intro";
const CAL_ORIGIN = "https://cal.com";

// "user/event" style paths only: letters, digits, dash, underscore
const CAL_PATH = /^[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*$/;

/**
 * The Cal link ("flucks/intro") from NEXT_PUBLIC_CAL_LINK. Also takes a full cal.com URL.
 * Anything else falls back to the default, so a typo never sends people somewhere odd.
 */
export function calLinkFrom(raw: string | undefined): string {
    let value = raw?.trim() ?? "";
    if (/^https?:\/\//i.test(value)) {
        try {
            const url = new URL(value);
            if (url.hostname !== "cal.com" && url.hostname !== "www.cal.com") return DEFAULT_CAL_LINK;
            value = url.pathname;
        } catch {
            return DEFAULT_CAL_LINK;
        }
    }
    value = value.replace(/\/{2,}/g, "/").replace(/^\/+|\/+$/g, "");
    return CAL_PATH.test(value) ? value : DEFAULT_CAL_LINK;
}

/** Read here as a literal so Next inlines it into the browser bundle. */
export const CAL_LINK = calLinkFrom(process.env.NEXT_PUBLIC_CAL_LINK);

export const bookingPageUrl = (link: string) => `${CAL_ORIGIN}/${link}`;

export type BookingPrefill = { name?: string; email?: string; notes?: string };

const setValues = (prefill: BookingPrefill = {}) =>
    Object.entries(prefill).filter((entry): entry is [string, string] => typeof entry[1] === "string" && entry[1].trim() !== "");

/** Adds name/email/notes to a cal.com booking URL. Other hosts are returned unchanged. */
export function withPrefill(href: string, prefill: BookingPrefill): string {
    let url: URL;
    try {
        url = new URL(href);
    } catch {
        return href;
    }
    if (url.hostname !== "cal.com" && !url.hostname.endsWith(".cal.com")) return href;
    const values = setValues(prefill);
    if (values.length === 0) return href;
    for (const [key, value] of values) url.searchParams.set(key, value.trim());
    return url.toString();
}

/** Config for the popup: month view, dark theme, and any prefill values that are set. */
export function modalConfig(prefill?: BookingPrefill) {
    return {
        layout: "month_view" as const,
        theme: "dark" as const,
        ...Object.fromEntries(setValues(prefill).map(([k, v]) => [k, v.trim()])),
    };
}
