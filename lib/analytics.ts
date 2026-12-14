/**
 * Conversion events. The site has no analytics tool installed yet, so this reports to whichever
 * one is on the page (Google tag / GTM, Plausible) and always fires a `flucks:conversion` DOM
 * event, so a tool added later can listen for it. Never throws: tracking must not break a page.
 */
type Props = Record<string, string | number | boolean | undefined>;

type AnalyticsWindow = {
    gtag?: (...args: unknown[]) => void;
    plausible?: (name: string, options?: { props?: Props }) => void;
    dataLayer?: unknown[];
    dispatchEvent?: (event: Event) => boolean;
};

const attempt = (fn: () => void) => {
    try {
        fn();
    } catch {
        // a blocked or broken analytics script must not affect the page
    }
};

export function trackConversion(name: string, props: Props = {}) {
    if (typeof window === "undefined") return;
    const w = window as unknown as AnalyticsWindow;
    if (typeof w.gtag === "function") attempt(() => w.gtag!("event", name, props));
    if (typeof w.plausible === "function") attempt(() => w.plausible!(name, { props }));
    // gtag already writes to the data layer, so push directly only for a GTM-only setup
    else if (Array.isArray(w.dataLayer)) attempt(() => w.dataLayer!.push({ event: name, ...props }));
    if (typeof w.dispatchEvent === "function") {
        attempt(() => w.dispatchEvent!(new CustomEvent("flucks:conversion", { detail: { name, props } })));
    }
}
