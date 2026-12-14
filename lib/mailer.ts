import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/constants/site";
import type { Lead } from "@/lib/contact/lead";
import ContactConfirmation from "@/emails/contact-confirmation";
import LeadNotification, { leadSubject } from "@/emails/lead-notification";

const DEFAULT_FROM = "Flucks <no-reply@flucks.in>";

type SendResult = Awaited<ReturnType<Resend["emails"]["send"]>>;

/** Resend reports API errors in the result instead of throwing; turn them into rejections. */
const unwrap = async (pending: Promise<SendResult>) => {
    const { error } = await pending;
    if (error) throw new Error(`Resend: ${error.message}`);
};

/**
 * Sends the lead alert to Flucks and the confirmation to the visitor, in parallel.
 * Throws if the lead alert fails (a lost lead is what matters). A failed confirmation
 * is only logged, so the visitor still sees their message go through.
 */
export async function sendContactEmails(lead: Lead, opts: { now?: Date } = {}): Promise<void> {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.EMAIL_TO;
    if (!apiKey) throw new Error("RESEND_API_KEY is not set");
    if (!to) throw new Error("EMAIL_TO is not set");

    const from = process.env.EMAIL_FROM || DEFAULT_FROM;
    const resend = new Resend(apiKey);

    const [alert, confirmation] = await Promise.allSettled([
        unwrap(
            resend.emails.send({
                from,
                to: [to],
                replyTo: lead.email,
                subject: leadSubject(lead),
                react: LeadNotification({ lead, submittedAt: opts.now ?? new Date() }),
            }),
        ),
        unwrap(
            resend.emails.send({
                from,
                to: [lead.email],
                replyTo: CONTACT_EMAIL,
                subject: "Thanks for reaching out to Flucks",
                react: ContactConfirmation({ lead }),
            }),
        ),
    ]);

    if (confirmation.status === "rejected") {
        console.error("Contact confirmation email failed:", confirmation.reason);
    }
    if (alert.status === "rejected") throw alert.reason;
}
