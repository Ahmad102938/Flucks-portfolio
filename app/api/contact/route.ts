import { NextResponse } from "next/server";
import { isHoneypotFilled, parseLead } from "@/lib/contact/lead";
import { createRateLimiter } from "@/lib/contact/rate-limit";
import { sendContactEmails } from "@/lib/mailer";

// Per server instance: a brake on one abuser, not a global quota
const limiter = createRateLimiter({ limit: 5, windowMs: 60 * 60 * 1000 });

/** The visitor's IP: the first hop of x-forwarded-for, so proxies added after it don't split the count. */
const clientKey = (req: Request) =>
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown";

export async function POST(req: Request) {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    // Bots fill the hidden field; tell them it worked and send nothing
    if (isHoneypotFilled(body)) return NextResponse.json({ success: true }, { status: 200 });

    // Rejected input sends nothing, so it doesn't count toward the visitor's limit
    const parsed = parseLead(body);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

    if (!limiter.hit(clientKey(req))) {
        return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    try {
        await sendContactEmails(parsed.lead);
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("Contact API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
