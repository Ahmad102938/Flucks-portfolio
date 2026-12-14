import { describe, expect, it } from "vitest";
import { firstNameOf, makeRefId, truncate } from "./format";

describe("firstNameOf", () => {
    it.each([
        ["Ada Lovelace", "Ada"],
        ["José María", "José"],
        ["O'Neil", "O'Neil"],
        ["https://evil.tld", null],
        ["Claim-your-refund-at-our-website-today", null],
        ["<b>x</b>", null],
        ["", null],
    ])("%s → %s", (name, first) => {
        expect(firstNameOf(name)).toBe(first);
    });
});

describe("makeRefId", () => {
    it("is FLK-YYMMDD-XXXX with the IST date", () => {
        // 20:00 UTC on 13 Dec is already 14 Dec in IST
        expect(makeRefId(new Date("2026-12-13T20:00:00Z"), () => 0)).toBe("FLK-261214-0000");
    });

    it("uses four base36 characters", () => {
        expect(makeRefId(new Date("2026-01-05T00:00:00Z"))).toMatch(/^FLK-260105-[0-9A-Z]{4}$/);
    });
});

describe("truncate", () => {
    it("adds an ellipsis only when the text is cut", () => {
        expect(truncate("hello", 10)).toBe("hello");
        expect(truncate("hello world", 5)).toBe("hello…");
    });

    it("cuts at a word boundary when there is one", () => {
        expect(truncate("intelligent ticket routing, provider matching", 32)).toBe("intelligent ticket routing…");
    });
});
