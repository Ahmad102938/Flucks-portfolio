import { describe, expect, it } from "vitest";
import { CAL_NAMESPACE, bookingPageUrl, calLinkFrom, modalConfig, withPrefill } from "./cal";

describe("calLinkFrom", () => {
    it("defaults to the Flucks intro event when unset or blank", () => {
        expect(calLinkFrom(undefined)).toBe("masum-ahmad-raza-p1p8jm/intro");
        expect(calLinkFrom("   ")).toBe("masum-ahmad-raza-p1p8jm/intro");
    });

    it("accepts a plain link and trims slashes and spaces", () => {
        expect(calLinkFrom(" /flucks/discovery/ ")).toBe("flucks/discovery");
    });

    it("tolerates doubled slashes", () => {
        expect(calLinkFrom("masum-ahmad-raza-p1p8jm//intro")).toBe("masum-ahmad-raza-p1p8jm/intro");
    });

    it("accepts a full cal.com URL", () => {
        expect(calLinkFrom("https://cal.com/masum-ahmad-raza-p1p8jm/intro?x=1")).toBe("masum-ahmad-raza-p1p8jm/intro");
    });

    it("falls back to the default for anything that is not a cal link", () => {
        expect(calLinkFrom("javascript:alert(1)")).toBe("masum-ahmad-raza-p1p8jm/intro");
        expect(calLinkFrom("https://evil.example/flucks")).toBe("masum-ahmad-raza-p1p8jm/intro");
        expect(calLinkFrom("flucks/<b>")).toBe("masum-ahmad-raza-p1p8jm/intro");
    });
});

describe("bookingPageUrl", () => {
    it("builds the public cal.com page", () => {
        expect(bookingPageUrl("masum-ahmad-raza-p1p8jm/intro")).toBe("https://cal.com/masum-ahmad-raza-p1p8jm/intro");
    });
});

describe("withPrefill", () => {
    it("adds name, email and notes to a cal.com link", () => {
        const url = new URL(
            withPrefill("https://cal.com/masum-ahmad-raza-p1p8jm/intro", { name: "Ada Lovelace", email: "ada@example.com", notes: "Ref FLK-1" }),
        );
        expect(url.origin + url.pathname).toBe("https://cal.com/masum-ahmad-raza-p1p8jm/intro");
        expect(url.searchParams.get("name")).toBe("Ada Lovelace");
        expect(url.searchParams.get("email")).toBe("ada@example.com");
        expect(url.searchParams.get("notes")).toBe("Ref FLK-1");
    });

    it("skips empty values", () => {
        expect(withPrefill("https://cal.com/masum-ahmad-raza-p1p8jm/intro", { name: "", email: undefined })).toBe(
            "https://cal.com/masum-ahmad-raza-p1p8jm/intro",
        );
    });

    it("leaves non-cal.com links untouched", () => {
        expect(withPrefill("https://calendly.com/flucks", { name: "Ada" })).toBe("https://calendly.com/flucks");
    });
});

describe("modalConfig", () => {
    it("uses the month view in the dark theme", () => {
        expect(modalConfig()).toEqual({ layout: "month_view", theme: "dark" });
    });

    it("includes only the prefill values that are set", () => {
        expect(modalConfig({ name: "Ada", email: "", notes: "Ref FLK-1" })).toEqual({
            layout: "month_view",
            theme: "dark",
            name: "Ada",
            notes: "Ref FLK-1",
        });
    });

    it("uses the intro namespace", () => {
        expect(CAL_NAMESPACE).toBe("intro");
    });
});
