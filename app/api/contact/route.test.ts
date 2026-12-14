import { beforeEach, describe, expect, it, vi } from "vitest";

const sendContactEmails = vi.fn();
vi.mock("@/lib/mailer", () => ({ sendContactEmails }));

const valid = { name: "Ada Lovelace", email: "ada@example.com", projectType: "Website", formElapsedMs: 20000 };

// A fresh module per test, so each one gets its own rate limiter
const loadPost = async () => {
    vi.resetModules();
    return (await import("./route")).POST;
};

const post = (
    POST: (req: Request) => Promise<Response>,
    body: unknown,
    ip = "1.2.3.4",
    headers: Record<string, string> = {},
) =>
    POST(
        new Request("http://localhost/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-forwarded-for": ip, ...headers },
            body: typeof body === "string" ? body : JSON.stringify(body),
        }),
    );

beforeEach(() => {
    sendContactEmails.mockReset();
    sendContactEmails.mockResolvedValue(undefined);
});

describe("POST /api/contact", () => {
    it("sends the parsed lead and succeeds", async () => {
        const POST = await loadPost();
        const res = await post(POST, valid);
        expect(res.status).toBe(200);
        const json = await res.json();
        expect(json).toEqual({
            success: true,
            refId: expect.stringMatching(/^FLK-\d{6}-[0-9A-Z]{4}$/),
            responseTime: "1–2 business days",
        });
        expect(json.refId).toBe(sendContactEmails.mock.calls[0][1].refId);
        expect(sendContactEmails).toHaveBeenCalledTimes(1);
        expect(sendContactEmails.mock.calls[0][0]).toMatchObject({ name: "Ada Lovelace", budget: "" });
    });

    it("rejects an invalid email with 400", async () => {
        const POST = await loadPost();
        const res = await post(POST, { ...valid, email: "nope" });
        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: "Invalid email format" });
    });

    it("rejects a body that is not JSON with 400", async () => {
        const POST = await loadPost();
        const res = await post(POST, "not json");
        expect(res.status).toBe(400);
        expect(await res.json()).toEqual({ error: "Invalid request" });
    });

    it("fakes success for a filled honeypot without sending", async () => {
        const POST = await loadPost();
        const res = await post(POST, { ...valid, hp_check: "spam" });
        expect(res.status).toBe(200);
        expect(await res.json()).toEqual({ success: true });
        expect(sendContactEmails).not.toHaveBeenCalled();
    });

    it("allows five posts per IP per hour, keyed on the first forwarded IP", async () => {
        const POST = await loadPost();
        const statuses = [];
        for (let i = 0; i < 6; i++) statuses.push((await post(POST, valid, "1.2.3.4, 10.0.0.1")).status);
        expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);

        const blocked = await post(POST, valid, "1.2.3.4, 10.0.0.9");
        expect(await blocked.json()).toEqual({ error: "Too many requests" });

        expect((await post(POST, valid, "5.6.7.8")).status).toBe(200);
    });

    it("does not count honeypot hits toward the limit", async () => {
        const POST = await loadPost();
        for (let i = 0; i < 6; i++) await post(POST, { ...valid, hp_check: "spam" });
        expect((await post(POST, valid)).status).toBe(200);
    });

    it("does not count rejected submissions toward the limit", async () => {
        const POST = await loadPost();
        for (let i = 0; i < 6; i++) await post(POST, { ...valid, email: "nope" });
        expect((await post(POST, valid)).status).toBe(200);
    });

    it("sends a reference, the tracking data, the IP country and a device summary (C7, C18, C19)", async () => {
        const POST = await loadPost();
        await post(
            POST,
            { ...valid, timeline: "ASAP", sourcePage: "https://flucks.in/", utm: { source: "linkedin" } },
            "1.2.3.4",
            {
                "x-vercel-ip-country": "gb",
                "user-agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            },
        );
        const [lead, opts] = sendContactEmails.mock.calls[0];
        expect(lead.timeline).toBe("ASAP");
        expect(opts.refId).toMatch(/^FLK-\d{6}-[0-9A-Z]{4}$/);
        expect(opts.meta).toEqual({
            tracking: expect.objectContaining({ sourcePage: "https://flucks.in/", utmSource: "linkedin" }),
            ipCountry: "GB",
            device: "Chrome 131 · Windows · Desktop",
        });
    });

    it("ignores a country header that isn't a two-letter code", async () => {
        const POST = await loadPost();
        await post(POST, valid, "1.2.3.4", { "x-vercel-ip-country": "<script>" });
        expect(sendContactEmails.mock.calls[0][1].meta.ipCountry).toBe("");
    });

    it("treats a form submitted within 3 seconds as a bot: fake success, nothing sent (C20)", async () => {
        const POST = await loadPost();
        const res = await post(POST, { ...valid, formElapsedMs: 1200 });
        expect(res.status).toBe(200);
        expect(await res.json()).toEqual({ success: true });
        expect(sendContactEmails).not.toHaveBeenCalled();
    });

    it("still accepts a submission without timing data", async () => {
        const POST = await loadPost();
        const noTiming: Record<string, unknown> = { ...valid };
        delete noTiming.formElapsedMs;
        expect((await post(POST, noTiming)).status).toBe(200);
        expect(sendContactEmails).toHaveBeenCalledTimes(1);
    });

    it("returns 500 when the lead alert cannot be sent", async () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        sendContactEmails.mockRejectedValue(new Error("Resend: down"));
        const POST = await loadPost();
        const res = await post(POST, valid);
        expect(res.status).toBe(500);
        expect(await res.json()).toEqual({ error: "Internal Server Error" });
    });
});
