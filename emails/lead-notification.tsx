import { Button, Column, Row, Section, Text } from "@react-email/components";
import type { Lead } from "@/lib/contact/lead";
import { EmailLayout, accent, body, card, colors, heading, label } from "./components/email-layout";

export const leadSubject = (lead: Lead) => `New lead: ${lead.name} · ${lead.projectType}`;

const istFormat = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
    hourCycle: "h23",
});

const DETAILS: [string, keyof Lead][] = [
    ["Name", "name"],
    ["Email", "email"],
    ["Phone", "phone"],
    ["Country", "country"],
    ["Project type", "projectType"],
    ["Pages", "numberOfPages"],
    ["Budget", "budget"],
    ["Preferred reply", "preferredResponseMethod"],
];

export const LeadNotification = ({ lead, submittedAt }: { lead: Lead; submittedAt: Date }) => (
    <EmailLayout preview={`${lead.name} wants to talk about a ${lead.projectType}.`}>
        <Text style={heading}>
            New lead from <span style={accent}>{lead.name}</span>
        </Text>
        <Text style={body}>Submitted {istFormat.format(submittedAt)} IST through the flucks.in contact form.</Text>

        <Section style={{ ...card, margin: "24px 0" }}>
            <Text style={label}>Details</Text>
            {DETAILS.map(([name, key]) => (
                <Row key={key} style={{ borderBottom: `1px solid ${colors.border}` }}>
                    <Column style={{ width: "40%", padding: "8px 0", verticalAlign: "top" }}>
                        <Text style={{ ...body, margin: 0 }}>{name}</Text>
                    </Column>
                    <Column style={{ padding: "8px 0", verticalAlign: "top" }}>
                        <Text style={{ ...body, color: colors.text, margin: 0 }}>{lead[key] || "—"}</Text>
                    </Column>
                </Row>
            ))}
        </Section>

        <Text style={label}>Message</Text>
        <Section style={{ borderLeft: `3px solid ${colors.muted}`, padding: "4px 0 4px 16px", margin: "0 0 28px" }}>
            <Text style={{ ...body, color: colors.text, whiteSpace: "pre-wrap", margin: 0 }}>
                {lead.message || "—"}
            </Text>
        </Section>

        <Button
            href={`mailto:${lead.email}`}
            style={{
                backgroundColor: colors.text,
                color: colors.page,
                borderRadius: "999px",
                padding: "12px 24px",
                fontSize: "14px",
                fontWeight: 600,
            }}
        >
            {`Reply to ${lead.name}`}
        </Button>
    </EmailLayout>
);

LeadNotification.PreviewProps = {
    lead: {
        name: "Ada Lovelace",
        email: "ada@example.com",
        phone: "+919876543210",
        country: "India",
        projectType: "Website",
        numberOfPages: "5-10",
        budget: "",
        message: "We're launching a new product and need a fast, polished marketing site.\nCan we talk next week?",
        preferredResponseMethod: "email",
    } satisfies Lead,
    submittedAt: new Date("2026-12-14T05:30:00Z"),
};

export default LeadNotification;
