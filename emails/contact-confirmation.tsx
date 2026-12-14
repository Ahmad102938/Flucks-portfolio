import { Button, Column, Img, Link, Row, Section, Text } from "@react-email/components";
import { withPrefill } from "@/lib/booking/cal";
import type { Lead } from "@/lib/contact/lead";
import { BUDGETS, PROJECT_TYPES, TIMELINES, fromList } from "@/lib/contact/options";
import type { EmailConfig } from "@/lib/email/config";
import { firstNameOf } from "@/lib/email/format";
import type { RelatedWork } from "@/lib/email/related-work";
import {
    EmailLayout,
    GAP,
    accent,
    body,
    button,
    card,
    colors,
    heading,
    label,
    link,
    sans,
    strong,
} from "./components/email-layout";
import { fullConfig, sampleLead, sampleRefId, sampleRelated } from "./components/sample-data";

type Props = { lead: Lead; refId: string; config: EmailConfig; related: RelatedWork[] };

// This email goes to whatever address was typed into the form. It only repeats answers picked from
// the form's fixed lists and a plain first name, so it can never carry a stranger's message.

export const confirmationSubject = (lead: Lead) => {
    const first = firstNameOf(lead.name);
    return first ? `We got your message, ${first}. Here's what's next` : "We got your message. Here's what's next";
};

export const confirmationPreview = (lead: Lead, config: EmailConfig) => {
    const first = firstNameOf(lead.name);
    const thanks = first ? `Thanks ${first}, we've got your brief.` : "Thanks, we've got your brief.";
    return config.bookingUrl
        ? `${thanks} Here's what happens next and how to book a call.`
        : `${thanks} Here's what happens next.`;
};

const Step = ({ n, title, children, delay }: { n: number; title: string; children: string; delay: string }) => (
    <Text className={`fx-text fx-rise ${delay}`} style={{ ...body, margin: "0 0 16px" }}>
        <span style={{ ...accent, color: colors.text, fontSize: "18px" }}>{`${n}. `}</span>
        <span style={strong}>{title}</span>
        <br />
        {children}
    </Text>
);

export const ContactConfirmation = ({ lead, refId, config, related }: Props) => {
    const first = firstNameOf(lead.name);
    const projectType = fromList(PROJECT_TYPES, lead.projectType);
    const budgetAndTimeline = [fromList(BUDGETS, lead.budget), fromList(TIMELINES, lead.timeline)]
        .filter(Boolean)
        .join(" · ");
    const { founder } = config;

    return (
        <EmailLayout
            preview={confirmationPreview(lead, config)}
            config={config}
            footerNote="You're receiving this because you contacted us at flucks.in."
        >
            <Text className="fx-h1 fx-rise" style={heading}>
                {first ? (
                    <>
                        {"Thanks, "}
                        <span style={accent}>{first}</span>.
                    </>
                ) : (
                    <>
                        {"Thanks for "}
                        <span style={accent}>reaching out</span>.
                    </>
                )}
            </Text>
            <Text className="fx-text fx-rise fx-d1" style={body}>
                Your brief reached us and it&apos;s with the team now. Here&apos;s what happens next.
            </Text>

            <Section className="fx-rise fx-d1" style={{ ...card, margin: `0 0 32px` }}>
                <Text style={label}>{`Your request · #${refId}`}</Text>
                {projectType ? (
                    <Text className="fx-text" style={{ ...body, ...strong, margin: "0 0 4px" }}>
                        {projectType}
                    </Text>
                ) : null}
                {budgetAndTimeline ? (
                    <Text className="fx-text" style={{ ...body, margin: "0 0 4px" }}>
                        {budgetAndTimeline}
                    </Text>
                ) : null}
                <Text style={{ ...body, fontSize: "13px", lineHeight: "20px", margin: "8px 0 0" }}>
                    Mention this reference if you write to us about this project.
                </Text>
            </Section>

            <Text style={label}>What happens next</Text>
            <Step n={1} title="We review your brief" delay="fx-d1">
                We read through what you sent and look at your goals, scope and budget.
            </Step>
            <Step n={2} title={`We reply within ${config.responseTime}`} delay="fx-d2">
                You get a personal reply with questions or first ideas. We work in IST with overlap for UK, EU and Gulf hours.
            </Step>
            <Step n={3} title="We book a kickoff call" delay="fx-d3">
                {config.bookingUrl
                    ? "Pick a time below, or we'll suggest one."
                    : "A short call to agree on scope, timeline and next steps."}
            </Step>

            {config.bookingUrl ? (
                <Section className="fx-rise fx-d4" style={{ margin: `8px 0 32px` }}>
                    <Button
                        href={withPrefill(config.bookingUrl, { name: lead.name, email: lead.email, notes: `Ref ${refId}` })}
                        className="fx-btn"
                        style={button}
                    >
                        Book your intro call →
                    </Button>
                    <Text style={{ ...body, fontSize: "13px", lineHeight: "20px", margin: "12px 0 0" }}>
                        {`Prefer to wait? We'll reach out within ${config.responseTime}.`}
                    </Text>
                </Section>
            ) : null}

            <Section style={{ ...card, backgroundColor: colors.page, margin: `${GAP} 0 32px` }}>
                <Text className="fx-text fx-wrap" style={{ ...body, color: colors.text, margin: 0 }}>
                    Have more details, files or questions? Just reply to this email. It comes straight to our team at{" "}
                    <Link href={`mailto:${config.replyTo}`} style={link}>
                        {config.replyTo}
                    </Link>
                    .
                </Text>
            </Section>

            {related.length > 0 ? (
                <Section style={{ margin: `0 0 32px` }}>
                    <Text style={label}>While you wait</Text>
                    <Row>
                        {related.map((work, i) => (
                            <Column
                                key={work.url}
                                className="fx-stack fx-stack-gap"
                                style={{ width: "50%", verticalAlign: "top", padding: i === 0 ? "0 6px 0 0" : "0 0 0 6px" }}
                            >
                                <Section style={{ ...card, padding: "16px 18px" }}>
                                    <Link href={work.url} style={{ ...strong, fontFamily: sans, fontSize: "15px", textDecoration: "none" }}>
                                        {`${work.title} →`}
                                    </Link>
                                    <Text style={{ ...body, fontSize: "13px", lineHeight: "20px", margin: "6px 0 0" }}>
                                        {work.summary}
                                    </Text>
                                </Section>
                            </Column>
                        ))}
                    </Row>
                </Section>
            ) : null}

            <Text className="fx-text" style={{ ...body, color: colors.text, margin: "0 0 12px" }}>
                Talk soon,
            </Text>
            {founder.name ? (
                <Row>
                    {founder.photoUrl ? (
                        <Column style={{ width: "48px", verticalAlign: "middle", paddingRight: "12px" }}>
                            <Img
                                src={founder.photoUrl}
                                width="48"
                                height="48"
                                alt={founder.name}
                                style={{ display: "block", width: "48px", height: "48px", borderRadius: "999px", objectFit: "cover" }}
                            />
                        </Column>
                    ) : null}
                    <Column style={{ verticalAlign: "middle" }}>
                        <Text style={{ ...body, ...strong, margin: 0 }}>{founder.name}</Text>
                        {founder.title || founder.linkedin ? (
                            <Text style={{ ...body, fontSize: "13px", lineHeight: "20px", margin: 0 }}>
                                {founder.title ? `${founder.title}, Flucks` : null}
                                {founder.title && founder.linkedin ? " · " : null}
                                {founder.linkedin ? (
                                    <Link href={founder.linkedin} style={{ ...link, color: colors.muted }}>
                                        LinkedIn
                                    </Link>
                                ) : null}
                            </Text>
                        ) : null}
                    </Column>
                </Row>
            ) : (
                <Text style={{ ...body, ...strong, margin: 0 }}>The Flucks team</Text>
            )}
        </EmailLayout>
    );
};

ContactConfirmation.PreviewProps = {
    lead: sampleLead,
    refId: sampleRefId,
    config: fullConfig,
    related: sampleRelated,
} satisfies Props;

export default ContactConfirmation;
