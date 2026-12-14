import { describe, expect, it } from "vitest";
import { isHoneypotFilled, parseLead } from "./lead";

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
