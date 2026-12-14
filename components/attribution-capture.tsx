"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/contact/attribution";

/** Remembers the visitor's UTM tags and referrer for the contact form. Renders nothing. */
export const AttributionCapture = () => {
    useEffect(() => {
        captureAttribution();
    }, []);
    return null;
};
