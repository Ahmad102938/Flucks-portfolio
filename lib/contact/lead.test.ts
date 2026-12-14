import { describe, expect, it } from "vitest";
import { formElapsedMs, isHoneypotFilled, parseLead, parseTracking } from "./lead";

const valid = {
    name: "  Ada Lovelace ",
    email: "ada@example.com",
    projectType: "Website",
};

const errorOf = (body: unknown) => {
    const result = parseLead(body);
    return result.ok ? null : result.error;
};

describe("parseLead", () => {
    it("trims fields and fills missing optional fields with empty strings", () => {
        const result = parseLead(valid);
        expect(result).toEqual({
            ok: true,
            lead: {
                name: "Ada Lovelace",
                email: "ada@example.com",
                phone: "",
                country: "",
                projectType: "Website",
                numberOfPages: "",
                budget: "",
                message: "",
                preferredResponseMethod: "",
                timeline: "",
            },
        });
    });

    it.each(["name", "email", "projectType"])("rejects a missing %s", (field) => {
        expect(errorOf({ ...valid, [field]: "" })).toBe("Missing required fields");
    });

    it("rejects a malformed email", () => {
        expect(errorOf({ ...valid, email: "nope" })).toBe("Invalid email format");
    });

    it("rejects an invalid phone number", () => {
        expect(errorOf({ ...valid, phone: "123" })).toBe("Invalid phone number");
    });

    it("accepts a valid international phone number", () => {
        expect(errorOf({ ...valid, phone: "+919876543210" })).toBeNull();
    });

    it("collapses line breaks in single-line fields but keeps them in the message", () => {
        const result = parseLead({
            ...valid,
            name: "A\r\nBcc: x@y.z",
            projectType: "Web\nsite",
            message: "line one\nline two",
        });
        if (!result.ok) throw new Error(result.error);
        expect(result.lead.name).toBe("A Bcc: x@y.z");
        expect(result.lead.projectType).toBe("Web site");
        expect(result.lead.message).toBe("line one\nline two");
    });

    it.each([
        ["a non-string field", { ...valid, name: {} }],
        ["null", null],
        ["an array", []],
        ["a string", "hello"],
    ])("rejects %s as an invalid request", (_label, body) => {
        expect(errorOf(body)).toBe("Invalid request");
    });

    it("rejects a message over 5000 characters", () => {
        expect(errorOf({ ...valid, message: "x".repeat(5001) })).toBe("Message is too long");
        expect(errorOf({ ...valid, message: "x".repeat(5000) })).toBeNull();
    });

    it("rejects a name over 100 characters", () => {
        expect(errorOf({ ...valid, name: "x".repeat(101) })).toBe("Name is too long");
    });

    it("rejects other fields over 200 characters", () => {
        expect(errorOf({ ...valid, budget: "x".repeat(201) })).toBe("Budget is too long");
    });
});

describe("isHoneypotFilled", () => {
    it("is true when the hp_check field has text", () => {
        expect(isHoneypotFilled({ hp_check: "x" })).toBe(true);
    });

    it("ignores a website field, which password managers may autofill", () => {
        expect(isHoneypotFilled({ website: "https://ada.dev" })).toBe(false);
    });

    it("is false when the field is missing, blank or the body is not an object", () => {
        expect(isHoneypotFilled({})).toBe(false);
        expect(isHoneypotFilled({ hp_check: "   " })).toBe(false);
        expect(isHoneypotFilled(null)).toBe(false);
    });
});

describe("timeline", () => {
    it("is parsed like the other optional fields", () => {
        const result = parseLead({ ...valid, timeline: " Within 1 month " });
        expect(result.ok && result.lead.timeline).toBe("Within 1 month");
        expect(parseLead(valid)).toMatchObject({ ok: true, lead: { timeline: "" } });
    });
});

describe("email strictness", () => {
    it.each(["a@b.co?cc=x@y.z", "a@b.co&body=hi", "<a@b.co>", "a,b@c.co", 'a"b@c.co'])(
        "rejects %s, which could inject into a mailto link",
        (email) => {
            expect(errorOf({ ...valid, email })).toBe("Invalid email format");
        },
    );

    it("accepts plus-addressing and subdomains", () => {
        expect(errorOf({ ...valid, email: "ada+flucks@mail.example.co.uk" })).toBeNull();
    });
});

describe("parseTracking", () => {
    it("keeps http(s) URLs and UTM values", () => {
        expect(
            parseTracking({
                sourcePage: "https://flucks.in/?utm_source=x",
                referrer: "https://google.com/",
                utm: { source: "linkedin", medium: "social", campaign: "launch", term: "", content: "post" },
            }),
        ).toEqual({
            sourcePage: "https://flucks.in/?utm_source=x",
            referrer: "https://google.com/",
            utmSource: "linkedin",
            utmMedium: "social",
            utmCampaign: "launch",
            utmTerm: "",
            utmContent: "post",
        });
    });

    it("drops anything malformed instead of failing the submission", () => {
        const t = parseTracking({
            sourcePage: "javascript:alert(1)",
            referrer: 42,
            utm: { source: "x".repeat(201), medium: "a\nb" },
        });
        expect(t.sourcePage).toBe("");
        expect(t.referrer).toBe("");
        expect(t.utmSource).toBe("");
        expect(t.utmMedium).toBe("a b");
        expect(parseTracking(null).sourcePage).toBe("");
    });

    it("drops URLs over 500 characters", () => {
        expect(parseTracking({ sourcePage: `https://flucks.in/${"a".repeat(500)}` }).sourcePage).toBe("");
    });
});

describe("formElapsedMs", () => {
    it("reads a whole number of milliseconds", () => {
        expect(formElapsedMs({ formElapsedMs: 4200 })).toBe(4200);
        expect(formElapsedMs({ formElapsedMs: 0 })).toBe(0);
    });

    it.each([undefined, "123", -5, Number.NaN, 1.5])("is null for %s", (v) => {
        expect(formElapsedMs({ formElapsedMs: v })).toBeNull();
    });
});
