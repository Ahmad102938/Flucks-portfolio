import type { CSSProperties, ReactNode } from "react";
import {
    Body,
    Column,
    Container,
    Head,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Row,
    Section,
    Text,
} from "@react-email/components";
import { SITE_TAGLINE } from "@/constants/site";
import type { EmailConfig } from "@/lib/email/config";

// The site's dark stone palette. Web fonts don't load in most mail clients, so the fallbacks
// below are the design: the system sans, and Georgia italic for the serif accents.
export const colors = {
    page: "#0c0a09",
    card: "#1c1917",
    border: "#292524",
    text: "#fafaf9",
    muted: "#a8a29e",
} as const;

export const sans = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
export const serif = "Georgia, 'Times New Roman', Times, serif";

/** Vertical rhythm between blocks */
export const GAP = "24px";

/** Italic serif accent, like the site's Fraunces highlights */
export const accent: CSSProperties = { fontFamily: serif, fontStyle: "italic", fontWeight: 400 };

export const card: CSSProperties = {
    backgroundColor: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    padding: "20px 24px",
};

export const heading: CSSProperties = {
    color: colors.text,
    fontFamily: sans,
    fontSize: "32px",
    lineHeight: "38px",
    fontWeight: 600,
    margin: `0 0 12px`,
    letterSpacing: "-0.02em",
};

export const body: CSSProperties = {
    color: colors.muted,
    fontFamily: sans,
    fontSize: "15px",
    lineHeight: "24px",
    margin: `0 0 ${GAP}`,
};

export const strong: CSSProperties = { color: colors.text, fontWeight: 600 };

export const label: CSSProperties = {
    color: colors.muted,
    fontFamily: sans,
    fontSize: "11px",
    lineHeight: "16px",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    margin: "0 0 12px",
};

export const link: CSSProperties = { color: colors.text, textDecoration: "underline" };

/** Pill button: white on dark, bold. Goes full width on phones (fx-btn). */
export const button: CSSProperties = {
    backgroundColor: colors.text,
    color: colors.page,
    borderRadius: "999px",
    padding: "14px 26px",
    fontFamily: sans,
    fontSize: "15px",
    lineHeight: "20px",
    fontWeight: 700,
    textDecoration: "none",
    display: "inline-block",
};

export const buttonQuiet: CSSProperties = {
    ...button,
    backgroundColor: colors.page,
    color: colors.text,
    border: `1px solid ${colors.border}`,
};

// Classes sit next to the inline styles. Clients that keep <style> (Apple Mail, Gmail, iOS/Android
// apps, Outlook.com) get the phone layout; the rest get the inline desktop layout, which still fits.
const RESPONSIVE_CSS = `
.fx-wrap { word-break: break-word; overflow-wrap: anywhere; }
@media only screen and (max-width: 600px) {
  .fx-outer { padding: 12px 8px !important; }
  .fx-card { padding: 28px 24px !important; border-radius: 12px !important; }
  .fx-h1 { font-size: 26px !important; line-height: 32px !important; }
  .fx-text { font-size: 16px !important; line-height: 25px !important; }
  .fx-btn { display: block !important; width: 100% !important; box-sizing: border-box !important; text-align: center !important; padding: 14px 20px !important; }
  .fx-stack { display: block !important; width: 100% !important; box-sizing: border-box !important; }
  .fx-stack-gap { padding: 0 0 12px 0 !important; }
}`;

// Kept in its own block: clients that reject animation drop only this, never the layout above.
// Everything rests in its final state, so a client that ignores it shows the finished design.
const MOTION_CSS = `
@keyframes fx-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: no-preference) {
  .fx-rise { animation: fx-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
  .fx-d1 { animation-delay: 120ms; }
  .fx-d2 { animation-delay: 240ms; }
  .fx-d3 { animation-delay: 360ms; }
  .fx-d4 { animation-delay: 480ms; }
}`;

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

type LayoutProps = {
    preview: string;
    config: EmailConfig;
    /** Why the reader got this email, shown in the footer */
    footerNote: string;
    children: ReactNode;
};

export const EmailLayout = ({ preview, config, footerNote, children }: LayoutProps) => {
    const footerLinks = [
        { label: host(config.siteUrl), href: config.siteUrl },
        config.socials.linkedin && { label: "LinkedIn", href: config.socials.linkedin },
        config.socials.github && { label: "GitHub", href: config.socials.github },
    ].filter((l): l is { label: string; href: string } => Boolean(l));

    return (
        <Html lang="en" dir="ltr">
            <Head>
                <meta name="color-scheme" content="dark light" />
                <meta name="supported-color-schemes" content="dark light" />
                <style>{RESPONSIVE_CSS}</style>
                <style>{MOTION_CSS}</style>
            </Head>
            <Preview>{preview}</Preview>
            <Body style={{ backgroundColor: colors.page, margin: 0, padding: 0, fontFamily: sans }}>
                <Section bgcolor={colors.page} className="fx-outer" style={{ backgroundColor: colors.page, padding: "32px 16px", width: "100%" }}>
                    <Container
                        bgcolor={colors.page}
                        className="fx-card"
                        style={{
                            backgroundColor: colors.page,
                            border: `1px solid ${colors.border}`,
                            borderRadius: "20px",
                            maxWidth: "600px",
                            width: "100%",
                            padding: "40px",
                        }}
                    >
                        <Section className="fx-rise" style={{ margin: `0 0 32px` }}>
                            <Row>
                                <Column style={{ width: "48px", verticalAlign: "middle" }}>
                                    <Img
                                        src={`${config.assetBaseUrl}/email/logo@2x.gif`}
                                        width="48"
                                        height="48"
                                        alt="Flucks"
                                        style={{
                                            display: "block",
                                            width: "48px",
                                            height: "auto",
                                            borderRadius: "12px",
                                            // Styled alt text: looks like the wordmark when images are blocked
                                            ...accent,
                                            color: colors.text,
                                            fontSize: "20px",
                                            lineHeight: "48px",
                                        }}
                                    />
                                </Column>
                                <Column style={{ paddingLeft: "12px", verticalAlign: "middle" }}>
                                    <Text style={{ ...accent, color: colors.text, fontSize: "24px", lineHeight: "28px", margin: 0 }}>
                                        Flucks
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        {children}

                        <Text style={{ ...accent, color: colors.text, fontSize: "16px", lineHeight: "24px", margin: `32px 0 0` }}>
                            {SITE_TAGLINE}
                        </Text>
                        <Hr style={{ border: "none", borderTop: `1px solid ${colors.border}`, margin: `${GAP} 0 16px` }} />
                        <Text style={{ color: colors.muted, fontFamily: sans, fontSize: "12px", lineHeight: "20px", margin: 0 }}>
                            {footerLinks.map((l, i) => (
                                <span key={l.href}>
                                    {i > 0 ? " · " : ""}
                                    <Link href={l.href} style={{ color: colors.muted, textDecoration: "underline" }}>
                                        {l.label}
                                    </Link>
                                </span>
                            ))}
                        </Text>
                        {config.city ? (
                            <Text style={{ color: colors.muted, fontFamily: sans, fontSize: "12px", lineHeight: "20px", margin: "4px 0 0" }}>
                                {`${config.city}, India`}
                            </Text>
                        ) : null}
                        <Text style={{ color: colors.muted, fontFamily: sans, fontSize: "12px", lineHeight: "20px", margin: "4px 0 0" }}>
                            {footerNote}
                        </Text>
                    </Container>
                </Section>
            </Body>
        </Html>
    );
};
