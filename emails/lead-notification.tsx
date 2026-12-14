import { Fragment } from "react";
import { Button, Column, Row, Section, Text } from "@react-email/components";
import type { Lead, Tracking } from "@/lib/contact/lead";
import type { EmailConfig } from "@/lib/email/config";
import { firstNameOf } from "@/lib/email/format";
import {
    EmailLayout,
    GAP,
    accent,
    body,
    button,
    buttonQuiet,
    card,
    colors,
    heading,
    label,
    sans,
} from "./components/email-layout";
import { fullConfig, sampleLead, sampleRefId, sampleSubmittedAt, sampleTracking } from "./components/sample-data";

export type LeadMeta = {
    tracking: Tracking;
    /** Two-letter country from Vercel's x-vercel-ip-country header */
    ipCountry: string;
    /** Short browser / OS / device summary */
    device: string;
};

type Props = { lead: Lead; refId: string; submittedAt: Date; config: EmailConfig; meta: LeadMeta };

export const leadSubject = (lead: Lead, refId: string) =>
    [`New lead #${refId}`, lead.projectType, lead.budget, lead.name].filter(Boolean).join(" · ");

const timeIn = (timeZone: string) =>
    new Intl.DateTimeFormat("en-GB", { timeZone, dateStyle: "medium", timeStyle: "short", hourCycle: "h23" });
const IST = timeIn("Asia/Kolkata");
const UTC = timeIn("UTC");

const DETAILS: [string, keyof Lead][] = [
    ["Name", "name"],
    ["Email", "email"],
    ["Phone", "phone"],
    ["Country", "country"],
    ["Project type", "projectType"],
    ["Pages", "numberOfPages"],
    ["Budget", "budget"],
    ["Timeline", "timeline"],
    ["Preferred reply", "preferredResponseMethod"],
];

/** Label/value rows; on phones the label sits above its value */
const Rows = ({ rows }: { rows: [string, string][] }) => (
    <>
        {rows.map(([name, value]) => (
            <Row key={name} style={{ borderBottom: `1px solid ${colors.border}` }}>
                <Column className="fx-stack" style={{ width: "34%", padding: "9px 12px 9px 0", verticalAlign: "top" }}>
                    <Text style={{ ...body, fontSize: "13px", lineHeight: "20px", margin: 0 }}>{name}</Text>
                </Column>
                <Column className="fx-stack fx-stack-gap" style={{ padding: "9px 0", verticalAlign: "top" }}>
                    <Text className="fx-wrap" style={{ ...body, color: colors.text, fontSize: "14px", lineHeight: "20px", margin: 0 }}>
                        {value || "—"}
                    </Text>
                </Column>
            </Row>
        ))}
    </>
);

export const LeadNotification = ({ lead, refId, submittedAt, config, meta }: Props) => {
    const first = firstNameOf(lead.name) ?? lead.name;
    const replySubject = encodeURIComponent(`Re: Your project with Flucks (#${refId})`);
    const { tracking } = meta;

    return (
        <EmailLayout
            preview={`${lead.name} · ${lead.projectType}${lead.budget ? ` · ${lead.budget}` : ""}`}
            config={config}
            footerNote="Sent by the contact form on flucks.in."
        >
            <Text className="fx-h1 fx-rise" style={heading}>
                {"New lead from "}
                <span style={accent}>{lead.name}</span>
            </Text>
            <Text className="fx-text fx-rise fx-d1" style={body}>
                {`#${refId} · Received ${IST.format(submittedAt)} IST (${UTC.format(submittedAt)} UTC)`}
            </Text>

            <Section className="fx-rise fx-d2" style={{ margin: `0 0 32px` }}>
                <Row>
                    <Column className="fx-stack fx-stack-gap" style={{ width: "1%", whiteSpace: "nowrap", paddingRight: "10px" }}>
                        <Button href={`mailto:${lead.email}?subject=${replySubject}`} className="fx-btn" style={button}>
                            {`Reply to ${first}`}
                        </Button>
                    </Column>
                    <Column className="fx-stack">
                        {config.bookingUrl ? (
                            <Button href={config.bookingUrl} className="fx-btn" style={buttonQuiet}>
                                Open booking link
                            </Button>
                        ) : null}
                    </Column>
                </Row>
            </Section>

            <Section style={{ ...card, margin: `0 0 ${GAP}` }}>
                <Text style={label}>Details</Text>
                <Rows rows={DETAILS.map(([name, key]) => [name, lead[key]])} />
            </Section>

            <Text style={label}>Message</Text>
            <Section style={{ borderLeft: `3px solid ${colors.muted}`, padding: "4px 0 4px 16px", margin: `0 0 32px` }}>
                <Text className="fx-text fx-wrap" style={{ ...body, color: colors.text, margin: 0 }}>
                    {lead.message
                        ? lead.message.split("\n").map((line, i) => (
                              // <br> rather than white-space: pre-wrap, which Outlook desktop ignores
                              <Fragment key={i}>
                                  {i > 0 ? <br /> : null}
                                  {line}
                              </Fragment>
                          ))
                        : "—"}
                </Text>
            </Section>

            <Section style={{ ...card, margin: 0 }}>
                <Text style={label}>Where they came from</Text>
                <Rows
                    rows={[
                        ["Source page", tracking.sourcePage],
                        ["Referrer", tracking.referrer],
                        ["UTM source", tracking.utmSource],
                        ["UTM medium", tracking.utmMedium],
                        ["UTM campaign", tracking.utmCampaign],
                        ["UTM term", tracking.utmTerm],
                        ["UTM content", tracking.utmContent],
                        ["Country (IP)", meta.ipCountry],
                        ["Device", meta.device],
                    ]}
                />
                <Text style={{ ...body, fontFamily: sans, fontSize: "12px", lineHeight: "18px", margin: "12px 0 0" }}>
                    Reply goes straight to the lead: this email&apos;s Reply-To is their address.
                </Text>
            </Section>
        </EmailLayout>
    );
};

LeadNotification.PreviewProps = {
    lead: sampleLead,
    refId: sampleRefId,
    submittedAt: sampleSubmittedAt,
    config: fullConfig,
    meta: { tracking: sampleTracking, ipCountry: "GB", device: "Chrome 131 · macOS · Desktop" },
} satisfies Props;

export default LeadNotification;
