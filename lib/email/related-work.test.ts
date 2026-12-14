import { describe, expect, it } from "vitest";
import { relatedWork } from "./related-work";

const UTM = "utm_source=email&utm_medium=transactional&utm_campaign=contact_confirmation";

describe("relatedWork", () => {
    it("matches AI project types to AI case studies", () => {
        const work = relatedWork("AI Automation", "https://flucks.in");
        expect(work).toHaveLength(2);
        expect(work.map((w) => w.title)).toEqual(["Flenzo", "VideoLab"]);
    });

    it("matches app project types to app case studies", () => {
        expect(relatedWork("App Design & Development", "https://flucks.in").map((w) => w.title)).toEqual([
            "Dreamblend",
            "Music Streaming",
        ]);
    });

    it("matches web project types to web case studies", () => {
        expect(relatedWork("Web Design & Development", "https://flucks.in").map((w) => w.title)).toEqual([
            "Urban Guest",
            "Registration",
        ]);
    });

    it("falls back to the first two published projects", () => {
        expect(relatedWork("Something custom", "https://flucks.in").map((w) => w.title)).toEqual([
            "Dreamblend",
            "Flenzo",
        ]);
    });

    it("links absolute case-study URLs with UTM parameters and a one-line summary", () => {
        const [first] = relatedWork("AI Automation", "https://flucks.in");
        expect(first.url).toBe(`https://flucks.in/works/flenzo?${UTM}`);
        expect(first.summary.length).toBeGreaterThan(10);
        expect(first.summary.length).toBeLessThanOrEqual(121);
    });

    it("never links in-progress projects", () => {
        const all = ["AI Automation", "App Design & Development", "Web Design & Development", "x"].flatMap((t) =>
            relatedWork(t, "https://flucks.in"),
        );
        expect(all.some((w) => /acure-xpress|beyond-bell/.test(w.url))).toBe(false);
    });
});
