import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Lead } from "@/lib/contact/lead";

const send = vi.fn();
vi.mock("resend", () => ({
    Resend: vi.fn(() => ({ emails: { send } })),
}));

const { sendContactEmails } = await import("./mailer");

const lead: Lead = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    phone: "",
    country: "",
    projectType: "Website",
    numberOfPages: "",
    budget: "",
    message: "Hi",
    preferredResponseMethod: "email",
};

const ok = { data: { id: "1" }, error: null };
const failed = { data: null, error: { name: "validation_error", message: "nope" } };

/** Routes each send to a response by recipient: the lead alert goes to EMAIL_TO. */
const respond = (lead: unknown, confirmation: unknown) =>
    send.mockImplementation(async (payload: { to: string[] }) =>
        payload.to[0] === "team@flucks.in" ? lead : confirmation,
    );

const callTo = (address: string) =>
    send.mock.calls.map(([payload]) => payload).find((p) => p.to[0] === address);

beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("EMAIL_TO", "team@flucks.in");
    vi.stubEnv("EMAIL_FROM", "");
    send.mockReset();
});

afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
});

describe("sendContactEmails", () => {
    it("starts both sends before either finishes", async () => {
        let release!: () => void;
        const gate = new Promise<void>((resolve) => (release = resolve));
        send.mockImplementation(async () => {
            await gate;
            return ok;
        });
        const pending = sendContactEmails(lead);
        await Promise.resolve();
        expect(send).toHaveBeenCalledTimes(2);
        release();
        await pending;
    });

    it("sends the lead alert to EMAIL_TO with Reply-To set to the visitor", async () => {
        respond(ok, ok);
        await sendContactEmails(lead);
        expect(callTo("team@flucks.in")).toMatchObject({
            to: ["team@flucks.in"],
            replyTo: "ada@example.com",
            from: "Flucks <no-reply@flucks.in>",
            subject: "New lead: Ada Lovelace · Website",
        });
    });

    it("sends the confirmation to the visitor with Reply-To contact@flucks.in", async () => {
        respond(ok, ok);
        await sendContactEmails(lead);
        expect(callTo("ada@example.com")).toMatchObject({
            to: ["ada@example.com"],
            replyTo: "contact@flucks.in",
            subject: "Thanks for reaching out to Flucks",
        });
    });

    it("uses EMAIL_FROM when it is set", async () => {
        vi.stubEnv("EMAIL_FROM", "Flucks <onboarding@resend.dev>");
        respond(ok, ok);
        await sendContactEmails(lead);
        expect(callTo("team@flucks.in")?.from).toBe("Flucks <onboarding@resend.dev>");
    });

    it("rejects when the lead alert fails", async () => {
        respond(failed, ok);
        await expect(sendContactEmails(lead)).rejects.toThrow("nope");
    });

    it("rejects when the lead alert send throws", async () => {
        respond(Promise.reject(new Error("network down")), ok);
        await expect(sendContactEmails(lead)).rejects.toThrow("network down");
    });

    it("logs but resolves when only the confirmation fails", async () => {
        const log = vi.spyOn(console, "error").mockImplementation(() => {});
        respond(ok, failed);
        await expect(sendContactEmails(lead)).resolves.toBeUndefined();
        expect(log).toHaveBeenCalled();
    });

    it("rejects with a clear message when RESEND_API_KEY is missing", async () => {
        vi.stubEnv("RESEND_API_KEY", "");
        await expect(sendContactEmails(lead)).rejects.toThrow("RESEND_API_KEY");
        expect(send).not.toHaveBeenCalled();
    });

    it("rejects with a clear message when EMAIL_TO is missing", async () => {
        vi.stubEnv("EMAIL_TO", "");
        await expect(sendContactEmails(lead)).rejects.toThrow("EMAIL_TO");
    });
});
