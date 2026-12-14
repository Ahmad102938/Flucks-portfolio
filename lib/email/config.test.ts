import { describe, expect, it } from "vitest";
import { getEmailConfig } from "./config";

describe("getEmailConfig", () => {
    it("defaults to sending from and replying to contact@flucks.in", () => {
        const c = getEmailConfig({});
        expect(c.from).toBe("Flucks <contact@flucks.in>");
        expect(c.leadFrom).toBe("Flucks Leads <contact@flucks.in>");
        expect(c.replyTo).toBe("contact@flucks.in");
        expect(c.leadTo).toBe("contact@flucks.in");
        expect(c.responseTime).toBe("1–2 business days");
        expect(c.assetBaseUrl).toBe("https://flucks.in");
    });

    it("reads overrides from the environment", () => {
        const c = getEmailConfig({
            EMAIL_FROM: "Team <hello@flucks.in>",
            EMAIL_REPLY_TO: "hello@flucks.in",
            LEAD_NOTIFICATION_TO: "leads@flucks.in",
            RESPONSE_TIME: "24 hours",
            EMAIL_ASSET_BASE_URL: "https://cdn.flucks.in/",
        });
        expect(c.from).toBe("Team <hello@flucks.in>");
        expect(c.leadFrom).toBe("Flucks Leads <hello@flucks.in>");
        expect(c.replyTo).toBe("hello@flucks.in");
        expect(c.leadTo).toBe("leads@flucks.in");
        expect(c.responseTime).toBe("24 hours");
        expect(c.assetBaseUrl).toBe("https://cdn.flucks.in");
    });

    it("falls back to the older EMAIL_TO for the team inbox", () => {
        expect(getEmailConfig({ EMAIL_TO: "old@flucks.in" }).leadTo).toBe("old@flucks.in");
    });

    it("treats blank values as unset", () => {
        const c = getEmailConfig({ EMAIL_FROM: "  ", RESPONSE_TIME: "" });
        expect(c.from).toBe("Flucks <contact@flucks.in>");
        expect(c.responseTime).toBe("1–2 business days");
    });

    it("books through Cal.com by default, from NEXT_PUBLIC_CAL_LINK", () => {
        expect(getEmailConfig({}).bookingUrl).toBe("https://cal.com/masum-ahmad-raza-p1p8jm/intro");
        expect(getEmailConfig({ NEXT_PUBLIC_CAL_LINK: "flucks/discovery" }).bookingUrl).toBe(
            "https://cal.com/flucks/discovery",
        );
    });

    it("only accepts http(s) URLs for links and images", () => {
        expect(getEmailConfig({ NEXT_PUBLIC_BOOKING_URL: "javascript:alert(1)" }).bookingUrl).toBe(
            "https://cal.com/masum-ahmad-raza-p1p8jm/intro",
        );
        expect(getEmailConfig({ NEXT_PUBLIC_BOOKING_URL: "https://cal.com/flucks" }).bookingUrl).toBe(
            "https://cal.com/flucks",
        );
        expect(getEmailConfig({ FOUNDER_LINKEDIN: "not a url" }).founder.linkedin).toBe(
            getEmailConfig({}).founder.linkedin,
        );
        expect(getEmailConfig({ FOUNDER_PHOTO_URL: "javascript:x" }).founder.photoUrl).toMatch(/^https:/);
    });

    it("takes the founder from the about page and footer by default", () => {
        const c = getEmailConfig({});
        expect(c.founder).toEqual({
            name: "Masum Ahmad Raza",
            title: "Co-founder",
            linkedin: "https://www.linkedin.com/in/md-masum-ahmad-36a474265/",
            photoUrl: "https://flucks.in/assets/team/masum.jpeg",
        });
    });

    it("lets the environment override the founder", () => {
        const c = getEmailConfig({ FOUNDER_NAME: "Someone Else", FOUNDER_PHOTO_URL: "https://x.dev/me.png" });
        expect(c.founder.name).toBe("Someone Else");
        expect(c.founder.photoUrl).toBe("https://x.dev/me.png");
    });

    it("leaves the city empty until it is set", () => {
        expect(getEmailConfig({}).city).toBeNull();
        expect(getEmailConfig({ COMPANY_CITY: "Kolkata" }).city).toBe("Kolkata");
    });

    it("links the company LinkedIn and GitHub from the footer", () => {
        const c = getEmailConfig({});
        expect(c.socials.github).toBe("https://github.com/Flucks-Hub");
        expect(c.socials.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\//);
    });
});
