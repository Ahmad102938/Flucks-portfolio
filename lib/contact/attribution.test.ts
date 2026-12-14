import { describe, expect, it } from "vitest";
import { nextAttribution } from "./attribution";

const empty = { source: "", medium: "", campaign: "", term: "", content: "" };

describe("nextAttribution", () => {
    it("records UTMs and an outside referrer on landing", () => {
        expect(
            nextAttribution(null, "?utm_source=linkedin&utm_medium=social&utm_campaign=launch", "https://www.linkedin.com/", "flucks.in"),
        ).toEqual({
            utm: { source: "linkedin", medium: "social", campaign: "launch", term: "", content: "" },
            referrer: "https://www.linkedin.com/",
        });
    });

    it("keeps what it stored when later pages have no UTMs or an internal referrer", () => {
        const stored = { utm: { ...empty, source: "linkedin" }, referrer: "https://www.linkedin.com/" };
        expect(nextAttribution(stored, "", "https://flucks.in/works", "flucks.in")).toEqual(stored);
    });

    it("replaces UTMs when the visitor arrives again through a new campaign", () => {
        const stored = { utm: { ...empty, source: "linkedin" }, referrer: "https://www.linkedin.com/" };
        expect(nextAttribution(stored, "?utm_source=newsletter", "", "flucks.in").utm.source).toBe("newsletter");
    });

    it("ignores internal referrers and caps long values", () => {
        const result = nextAttribution(null, `?utm_term=${"x".repeat(300)}`, "https://flucks.in/", "flucks.in");
        expect(result.referrer).toBe("");
        expect(result.utm.term).toHaveLength(200);
    });
});
