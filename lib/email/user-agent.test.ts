import { describe, expect, it } from "vitest";
import { summarizeUserAgent } from "./user-agent";

describe("summarizeUserAgent", () => {
    it.each([
        [
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "Chrome 131 · macOS · Desktop",
        ],
        [
            "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
            "Safari 18 · iOS · Mobile",
        ],
        [
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0",
            "Edge 131 · Windows · Desktop",
        ],
        [
            "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
            "Chrome 131 · Android · Mobile",
        ],
        ["Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0", "Firefox 133 · Linux · Desktop"],
    ])("%s", (ua, summary) => {
        expect(summarizeUserAgent(ua)).toBe(summary);
    });

    it("is empty for a missing header and short for unknown agents", () => {
        expect(summarizeUserAgent(null)).toBe("");
        expect(summarizeUserAgent("curl/8.4.0")).toBe("curl/8.4.0");
        expect(summarizeUserAgent("x".repeat(300)).length).toBeLessThanOrEqual(81);
    });
});
