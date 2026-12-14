import { NextResponse } from "next/server";
import { formElapsedMs, isHoneypotFilled, parseLead, parseTracking } from "@/lib/contact/lead";
import { createRateLimiter } from "@/lib/contact/rate-limit";
import { getEmailConfig } from "@/lib/email/config";
import { makeRefId } from "@/lib/email/format";
import { summarizeUserAgent } from "@/lib/email/user-agent";
import { sendContactEmails } from "@/lib/mailer";

// In memory, per server instance: on Vercel each instance keeps its own count and a cold start
// resets it. A brake on one abuser, not a global quota. 5 per IP per hour.
const limiter = createRateLimiter({ limit: 5, windowMs: 60 * 60 * 1000 });

/** People take far longer than this to fill in the form; scripts post instantly */
const MIN_FILL_MS = 3000;

/**
 * The visitor's IP: the first hop of x-forwarded-for, so proxies added after it don't split the count.
 * Trustworthy on Vercel, which sets this header itself; behind another proxy a client could spoof it.
 */
const clientKey = (req: Request) =>
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown";

/** Vercel's two-letter country for the request IP, or "" */
const ipCountry = (req: Request) => {
    const v = req.headers.get("x-vercel-ip-country")?.trim().toUpperCase() ?? "";
    return /^[A-Z]{2}$/.test(v) ? v : "";
};

const fakeSuccess = () => NextResponse.json({ success: true }, { status: 200 });

export async function POST(req: Request) {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    // Bots fill the hidden field or submit instantly; tell them it worked and send nothing
    if (isHoneypotFilled(body)) return fakeSuccess();
    const elapsed = formElapsedMs(body);
    if (elapsed !== null && elapsed < MIN_FILL_MS) return fakeSuccess();

    // Rejected input sends nothing, so it doesn't count toward the visitor's limit
    const parsed = parseLead(body);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

    if (!limiter.hit(clientKey(req))) {
        return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const now = new Date();
    const refId = makeRefId(now);
    try {
        await sendContactEmails(parsed.lead, {
            refId,
            now,
            meta: {
                tracking: parseTracking(body),
                ipCountry: ipCountry(req),
                device: summarizeUserAgent(req.headers.get("user-agent")),
            },
        });
        return NextResponse.json({ success: true, refId, responseTime: getEmailConfig().responseTime }, { status: 200 });
    } catch (error) {
        console.error(`Contact API Error (#${refId}):`, error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
