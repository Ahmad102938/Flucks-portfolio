import { isValidPhoneNumber } from "libphonenumber-js";

/** A contact form submission, every field trimmed; "" means the visitor left it blank. */
export type Lead = {
    name: string;
    email: string;
    phone: string;
    country: string;
    projectType: string;
    numberOfPages: string;
    budget: string;
    message: string;
    preferredResponseMethod: string;
};

type Field = keyof Lead;

const FIELDS: { key: Field; label: string; max: number; multiline?: boolean }[] = [
    { key: "name", label: "Name", max: 100 },
    { key: "email", label: "Email", max: 254 },
    { key: "phone", label: "Phone", max: 200 },
    { key: "country", label: "Country", max: 200 },
    { key: "projectType", label: "Project type", max: 200 },
    { key: "numberOfPages", label: "Number of pages", max: 200 },
    { key: "budget", label: "Budget", max: 200 },
    { key: "message", label: "Message", max: 5000, multiline: true },
    { key: "preferredResponseMethod", label: "Preferred response method", max: 200 },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

export const parseLead = (
    body: unknown,
): { ok: true; lead: Lead } | { ok: false; error: string } => {
    if (!isRecord(body)) return { ok: false, error: "Invalid request" };

    const lead = {} as Lead;
    for (const { key, label, max, multiline } of FIELDS) {
        const raw = body[key] ?? "";
        if (typeof raw !== "string") return { ok: false, error: "Invalid request" };
        // Single-line fields end up in subjects and headers: never let a line break through
        const value = (multiline ? raw : raw.replace(/[\r\n]+/g, " ")).trim();
        if (value.length > max) return { ok: false, error: `${label} is too long` };
        lead[key] = value;
    }

    if (!lead.name || !lead.email || !lead.projectType) {
        return { ok: false, error: "Missing required fields" };
    }
    if (!EMAIL_RE.test(lead.email)) return { ok: false, error: "Invalid email format" };
    if (lead.phone && !isValidPhoneNumber(lead.phone)) {
        return { ok: false, error: "Invalid phone number" };
    }

    return { ok: true, lead };
};

/** Name of the form's hidden trap field. Deliberately meaningless, so password managers never autofill it. */
export const HONEYPOT_FIELD = "hp_check";

/** People never see the trap field; bots fill it in. */
export const isHoneypotFilled = (body: unknown): boolean => {
    if (!isRecord(body)) return false;
    const value = body[HONEYPOT_FIELD];
    return typeof value === "string" && value.trim() !== "";
};
