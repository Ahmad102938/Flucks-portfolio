import { Link, Section, Text } from "@react-email/components";
import type { Lead } from "@/lib/contact/lead";
import { CONTACT_EMAIL } from "@/constants/site";
import { EmailLayout, accent, body, card, colors, heading, label } from "./components/email-layout";

const STEPS = [
    ["We review your brief", "We read through what you sent and look at your goals, scope and budget."],
    ["We reply within 1–2 business days", "You get a personal reply with questions or first ideas."],
    ["We book a kickoff call", "A short call to agree on scope, timeline and next steps."],
] as const;

const row = (name: string, value: string) =>
    value ? (
        <Text key={name} style={{ ...body, margin: "0 0 6px" }}>
            <span style={{ color: colors.muted }}>{name}: </span>
            <span style={{ color: colors.text }}>{value}</span>
        </Text>
    ) : null;

export const ContactConfirmation = ({ lead }: { lead: Lead }) => {
    const firstName = lead.name.split(/\s+/)[0] || lead.name;

    return (
        <EmailLayout preview="We got your message. Here's what happens next.">
            <Text style={heading}>
                Thanks, <span style={accent}>{firstName}</span>.
            </Text>
            <Text style={body}>
                Your message reached us. Here is a copy of what you sent, and what happens next.
            </Text>

            <Section style={{ ...card, margin: "24px 0" }}>
                <Text style={label}>Your message</Text>
                {row("Project type", lead.projectType)}
                {row("Pages", lead.numberOfPages)}
                {row("Budget", lead.budget)}
                {lead.message ? (
                    <Text style={{ ...body, color: colors.text, whiteSpace: "pre-wrap", margin: "12px 0 0" }}>
                        {lead.message}
                    </Text>
                ) : null}
            </Section>

            <Text style={label}>What happens next</Text>
            {STEPS.map(([title, detail], i) => (
                <Text key={title} style={{ ...body, margin: "0 0 14px" }}>
                    <span style={{ ...accent, color: colors.text, fontSize: "18px" }}>{i + 1}. </span>
                    <span style={{ color: colors.text, fontWeight: 600 }}>{title}</span>
                    <br />
                    {detail}
                </Text>
            ))}

            <Section style={{ ...card, marginTop: "24px", borderColor: colors.muted }}>
                <Text style={{ ...body, color: colors.text, margin: 0 }}>
                    For further communication, write to{" "}
                    <Link href={`mailto:${CONTACT_EMAIL}`} style={{ color: colors.text, textDecoration: "underline" }}>
                        {CONTACT_EMAIL}
                    </Link>
                    . This address doesn&apos;t receive replies.
                </Text>
            </Section>
        </EmailLayout>
    );
};

ContactConfirmation.PreviewProps = {
    lead: {
        name: "Ada Lovelace",
        email: "ada@example.com",
        phone: "+919876543210",
        country: "India",
        projectType: "Website",
        numberOfPages: "5-10",
        budget: "$3k - $5k",
        message: "We're launching a new product and need a fast, polished marketing site.\nCan we talk next week?",
        preferredResponseMethod: "email",
    } satisfies Lead,
};

export default ContactConfirmation;
