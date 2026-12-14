"use client";

import React, { useCallback } from "react";
import { CAL_LINK, CAL_NAMESPACE, bookingPageUrl, modalConfig, withPrefill, type BookingPrefill } from "@/lib/booking/cal";
import { trackConversion } from "@/lib/analytics";

type CalApi = (method: string, ...args: unknown[]) => void;

let calPromise: Promise<CalApi> | null = null;
// Set when Cal's script is blocked or offline; clicks then open the booking page in a new tab
let embedFailed = false;

const watchEmbedScript = () => {
    const script = document.querySelector<HTMLScriptElement>('script[src*="cal.com/embed/embed.js"]');
    script?.addEventListener("error", () => {
        embedFailed = true;
    }, { once: true });
};

/**
 * Loads Cal.com's embed only when someone shows interest (hover, focus or click), so no page pays
 * for it up front. Loaded once per visit; the theme and the conversion listener are set here.
 */
function loadCal(): Promise<CalApi> {
    calPromise ??= import("@calcom/embed-react")
        .then(({ getCalApi }) => getCalApi({ namespace: CAL_NAMESPACE }))
        .then((api) => {
            const cal = api as unknown as CalApi;
            watchEmbedScript();
            cal("ui", { theme: "dark", layout: "month_view", hideEventTypeDetails: false });
            cal("on", {
                action: "bookingSuccessfulV2",
                callback: (e: CustomEvent<{ eventTypeId?: number | null; startTime?: string }>) => {
                    trackConversion("booking_completed", {
                        cal_link: CAL_LINK,
                        event_type_id: e.detail?.eventTypeId ?? undefined,
                    });
                },
            });
            return cal;
        })
        .catch((error) => {
            calPromise = null; // let the next click try again
            throw error;
        });
    return calPromise;
}

/** Fallback when the embed can't load (offline, blocked): open the booking page itself. */
function openBookingPage(prefill?: BookingPrefill) {
    window.open(withPrefill(bookingPageUrl(CAL_LINK), prefill ?? {}), "_blank", "noopener,noreferrer");
}

/** Open and warm up the booking popup from any button. */
export function useBookCall() {
    const preload = useCallback(() => {
        loadCal()
            .then((cal) => cal("preload", { calLink: CAL_LINK }))
            .catch(() => {});
    }, []);

    const open = useCallback((prefill?: BookingPrefill, source = "site") => {
        trackConversion("booking_opened", { source });
        if (embedFailed) return openBookingPage(prefill); // synchronous, so it isn't popup-blocked
        loadCal()
            .then((cal) => cal("modal", { calLink: CAL_LINK, config: modalConfig(prefill) }))
            .catch(() => openBookingPage(prefill));
    }, []);

    return { open, preload };
}

type BookCallButtonProps = {
    className?: string;
    children?: React.ReactNode;
    prefill?: BookingPrefill;
    /** Where the button sits, sent with the analytics event */
    source?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "type" | "children" | "className">;

/** A plain button that opens the Cal.com booking popup. Style it with `className`. */
export function BookCallButton({ className, children = "Book a call", prefill, source, ...rest }: BookCallButtonProps) {
    const { open, preload } = useBookCall();
    return (
        <button
            type="button"
            aria-haspopup="dialog"
            className={className}
            onPointerEnter={preload}
            onFocus={preload}
            onClick={() => open(prefill, source)}
            {...rest}
        >
            {children}
        </button>
    );
}
