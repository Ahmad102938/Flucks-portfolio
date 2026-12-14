import type { ReactElement } from "react";
import { render } from "@react-email/components";
import { Resend } from "resend";
import type { Lead } from "@/lib/contact/lead";
import { getEmailConfig } from "@/lib/email/config";
import { relatedWork } from "@/lib/email/related-work";
import ContactConfirmation, { confirmationSubject } from "@/emails/contact-confirmation";
import LeadNotification, { leadSubject, type LeadMeta } from "@/emails/lead-notification";

type SendResult = Awaited<ReturnType<Resend["emails"]["send"]>>;

/** Resend reports API errors in the result instead of throwing; turn them into rejections. */
const unwrap = async (pending: Promise<SendResult>) => {
    const { error } = await pending;
    if (error) throw new Error(`Resend: ${error.message}`);
};

/** HTML plus a plain-text part (links written out), for clients and filters that prefer text */
const renderBoth = async (email: ReactElement) => ({
    html: await render(email),
    text: await render(email, { plainText: true }),
});

/**
 * Sends the lead alert to the team and the confirmation to the visitor, in parallel.
 * Throws if the lead alert fails (a lost lead is what matters; the form then shows an error and
 * the visitor can retry). A failed confirmation is only logged, so the visitor still sees success.
 */
export async function sendContactEmails(
    lead: Lead,
    { refId, now = new Date(), meta }: { refId: string; now?: Date; meta: LeadMeta },
): Promise<void> {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY is not set");

    const config = getEmailConfig();
    const resend = new Resend(apiKey);

    const [alertBody, confirmationBody] = await Promise.all([
        renderBoth(LeadNotification({ lead, refId, submittedAt: now, config, meta })),
        renderBoth(
            ContactConfirmation({ lead, refId, config, related: relatedWork(lead.projectType, config.siteUrl) }),
        ),
    ]);

    const [alert, confirmation] = await Promise.allSettled([
        unwrap(
            resend.emails.send({
                from: config.leadFrom,
                to: [config.leadTo],
                replyTo: lead.email,
                subject: leadSubject(lead, refId),
                ...alertBody,
            }),
        ),
        unwrap(
            resend.emails.send({
                from: config.from,
                to: [lead.email],
                replyTo: config.replyTo,
                subject: confirmationSubject(lead),
                ...confirmationBody,
            }),
        ),
    ]);

    if (confirmation.status === "rejected") {
        console.error(`Contact confirmation email failed (#${refId}):`, confirmation.reason);
    }
    if (alert.status === "rejected") {
        console.error(`Lead alert email failed (#${refId}):`, alert.reason);
        throw alert.reason;
    }
}
