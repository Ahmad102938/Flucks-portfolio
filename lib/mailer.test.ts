import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { emptyTracking, minimalLead, sampleLead, sampleTracking } from "@/emails/components/sample-data";

const send = vi.fn();
vi.mock("resend", () => ({
    Resend: vi.fn(() => ({ emails: { send } })),
}));

const { sendContactEmails } = await import("./mailer");

type Payload = { from: string; to: string[]; replyTo: string; subject: string; html: string; text: string };

const ok = { data: { id: "1" }, error: null };
const failed = { data: null, error: { name: "validation_error", message: "nope" } };
const REF = "FLK-261214-AB12";
const opts = {
    refId: REF,
    now: new Date("2026-12-14T05:30:00Z"),
    meta: { tracking: sampleTracking, ipCountry: "GB", device: "Safari 18 · iOS · Mobile" },
};

/** Routes each send to a response by recipient: the lead alert goes to the team inbox. */
const respond = (lead: unknown, confirmation: unknown) =>
    send.mockImplementation(async (payload: Payload) => (payload.to[0] === "team@flucks.in" ? lead : confirmation));

const sent = (address: string) =>
    send.mock.calls.map(([payload]) => payload as Payload).find((p) => p.to[0] === address);

beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("LEAD_NOTIFICATION_TO", "team@flucks.in");
    vi.stubEnv("EMAIL_FROM", "");
    vi.stubEnv("EMAIL_REPLY_TO", "");
    vi.stubEnv("NEXT_PUBLIC_BOOKING_URL", "");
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
        const pending = sendContactEmails(sampleLead, opts);
        await vi.waitFor(() => expect(send).toHaveBeenCalledTimes(2));
        release();
        await pending;
    });

    it("sends the confirmation from and with Reply-To contact@flucks.in (C1)", async () => {
        respond(ok, ok);
        await sendContactEmails(sampleLead, opts);
        expect(sent(sampleLead.email)).toMatchObject({
            from: "Flucks <contact@flucks.in>",
            replyTo: "contact@flucks.in",
            subject: "We got your message, Ada. Here's what's next",
        });
    });

    it("sends the lead alert to the team with Reply-To set to the lead (C2, C5)", async () => {
        respond(ok, ok);
        await sendContactEmails(sampleLead, opts);
        expect(sent("team@flucks.in")).toMatchObject({
            from: "Flucks Leads <contact@flucks.in>",
            replyTo: sampleLead.email,
            subject: `New lead #${REF} · AI Automation · $5k - $10k · Ada Lovelace`,
        });
    });

    it("uses the same reference in both emails (C7)", async () => {
        respond(ok, ok);
        await sendContactEmails(sampleLead, opts);
        expect(sent("team@flucks.in")?.html).toContain(REF);
        expect(sent(sampleLead.email)?.html).toContain(REF);
    });

    it("falls back to EMAIL_TO, then contact@flucks.in, for the team inbox", async () => {
        vi.stubEnv("LEAD_NOTIFICATION_TO", "");
        vi.stubEnv("EMAIL_TO", "old@flucks.in");
        send.mockResolvedValue(ok);
        await sendContactEmails(sampleLead, opts);
        expect(sent("old@flucks.in")).toBeDefined();
    });

    it("adds a readable plain-text part with links written out (C17)", async () => {
        respond(ok, ok);
        await sendContactEmails(sampleLead, opts);
        const confirmation = sent(sampleLead.email)!.text;
        expect(confirmation).toContain("What happens next\n\n1. We review your brief");
        expect(confirmation).toContain("https://flucks.in/works/");
        expect(confirmation).not.toMatch(/<\/?(p|td|table|span)\b/);
        expect(sent("team@flucks.in")!.text).toContain("Happy to share sample emails.");
    });

    it("rejects when the lead alert fails", async () => {
        respond(failed, ok);
        await expect(sendContactEmails(sampleLead, opts)).rejects.toThrow("nope");
    });

    it("rejects when the lead alert send throws", async () => {
        respond(Promise.reject(new Error("network down")), ok);
        await expect(sendContactEmails(sampleLead, opts)).rejects.toThrow("network down");
    });

    it("logs but resolves when only the confirmation fails", async () => {
        const log = vi.spyOn(console, "error").mockImplementation(() => {});
        respond(ok, failed);
        await expect(sendContactEmails(sampleLead, opts)).resolves.toBeUndefined();
        expect(log).toHaveBeenCalledWith(expect.stringContaining("confirmation"), expect.anything());
    });

    it("handles a minimal lead with no tracking", async () => {
        respond(ok, ok);
        await sendContactEmails(minimalLead, { ...opts, meta: { tracking: emptyTracking, ipCountry: "", device: "" } });
        expect(sent("team@flucks.in")?.subject).toBe(`New lead #${REF} · Others · Sam`);
    });

    it("rejects with a clear message when RESEND_API_KEY is missing", async () => {
        vi.stubEnv("RESEND_API_KEY", "");
        await expect(sendContactEmails(sampleLead, opts)).rejects.toThrow("RESEND_API_KEY");
        expect(send).not.toHaveBeenCalled();
    });
});
