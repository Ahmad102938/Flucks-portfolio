import { beforeEach, describe, expect, it, vi } from "vitest";

const sendContactEmails = vi.fn();
vi.mock("@/lib/mailer", () => ({ sendContactEmails }));

const valid = { name: "Ada Lovelace", email: "ada@example.com", projectType: "Website" };

// A fresh module per test, so each one gets its own rate limiter
const loadPost = async () => {
    vi.resetModules();
    return (await import("./route")).POST;
};

const post = (POST: (req: Request) => Promise<Response>, body: unknown, ip = "1.2.3.4") =>
    POST(
        new Request("http://localhost/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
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
        expect(await res.json()).toEqual({ success: true });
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

    it("returns 500 when the lead alert cannot be sent", async () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        sendContactEmails.mockRejectedValue(new Error("Resend: down"));
        const POST = await loadPost();
        const res = await post(POST, valid);
        expect(res.status).toBe(500);
        expect(await res.json()).toEqual({ error: "Internal Server Error" });
    });
});
