// Where a visitor came from, remembered for the session so the contact form can report it even
// when they browse a few pages first. Read in the browser only; nothing here is shown on the page.

export type Utm = { source: string; medium: string; campaign: string; term: string; content: string };
export type Attribution = { utm: Utm; referrer: string };

const STORAGE_KEY = "flucks:attribution";
const MAX = 200;

const UTM_KEYS = ["source", "medium", "campaign", "term", "content"] as const;

const externalReferrer = (referrer: string, host: string) => {
    try {
        const url = new URL(referrer);
        return url.hostname.replace(/^www\./, "") === host.replace(/^www\./, "") ? "" : referrer.slice(0, 500);
    } catch {
        return "";
    }
};

/** What to store after a page load: new UTMs replace old ones; the first outside referrer is kept */
export const nextAttribution = (
    stored: Attribution | null,
    search: string,
    referrer: string,
    host: string,
): Attribution => {
    const params = new URLSearchParams(search);
    const utm = Object.fromEntries(
        UTM_KEYS.map((k) => [k, (params.get(`utm_${k}`) ?? "").trim().slice(0, MAX)]),
    ) as Utm;
    const hasUtm = UTM_KEYS.some((k) => utm[k]);
    return {
        utm: hasUtm ? utm : (stored?.utm ?? utm),
        referrer: stored?.referrer || externalReferrer(referrer, host),
    };
};

const read = (): Attribution | null => {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as Attribution) : null;
    } catch {
        return null;
    }
};

/** Call once per page load */
export const captureAttribution = () => {
    try {
        const next = nextAttribution(read(), window.location.search, document.referrer, window.location.hostname);
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
        // Private mode or blocked storage: the form still works, just without attribution
    }
};

/** What the contact form sends along with a submission */
export const attributionForSubmit = () => {
    const stored = read();
    return {
        sourcePage: window.location.href,
        referrer: stored?.referrer || document.referrer,
        utm: stored?.utm ?? null,
    };
};
