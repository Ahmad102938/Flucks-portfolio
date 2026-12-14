import { describe, expect, it } from "vitest";
import { BUDGETS, PROJECT_TYPES, TIMELINES, fromList } from "./options";

describe("fromList", () => {
    it("returns the value only when it is one of the form's fixed options", () => {
        expect(fromList(PROJECT_TYPES, "AI Automation")).toBe("AI Automation");
        expect(fromList(PROJECT_TYPES, "Claim refund at evil.tld")).toBeNull();
        expect(fromList(BUDGETS, "$1k - $3k")).toBe("$1k - $3k");
        expect(fromList(TIMELINES, "")).toBeNull();
    });
});
