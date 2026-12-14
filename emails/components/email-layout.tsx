import type { CSSProperties, ReactNode } from "react";
import {
    Body,
    Container,
    Head,
    Hr,
    Html,
    Link,
    Preview,
    Section,
    Text,
} from "@react-email/components";
import { LOCATION, SITE_TAGLINE, SITE_URL } from "@/constants/site";

// The site's dark stone palette. Web fonts don't load in most mail clients,
// so the sans is the system stack and the serif accent falls back to Georgia italic.
export const colors = {
    page: "#0c0a09",
    card: "#1c1917",
    border: "#292524",
    text: "#fafaf9",
    muted: "#a8a29e",
} as const;

export const sans =
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
export const serif = "Georgia, 'Times New Roman', serif";

/** Italic serif accent, like the site's Fraunces highlights. */
export const accent: CSSProperties = {
    fontFamily: serif,
    fontStyle: "italic",
    fontWeight: 400,
};

export const card: CSSProperties = {
    backgroundColor: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    padding: "24px",
};

export const heading: CSSProperties = {
    color: colors.text,
    fontSize: "28px",
    lineHeight: "36px",
    fontWeight: 600,
    margin: "0 0 12px",
    letterSpacing: "-0.02em",
};

export const body: CSSProperties = {
    color: colors.muted,
    fontSize: "15px",
    lineHeight: "24px",
    margin: "0 0 16px",
};

export const label: CSSProperties = {
    color: colors.muted,
    fontSize: "11px",
    lineHeight: "16px",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    margin: "0 0 12px",
};

const siteHost = SITE_URL.replace(/^https?:\/\//, "");

export const EmailLayout = ({ preview, children }: { preview: string; children: ReactNode }) => (
    <Html lang="en">
        <Head>
            <meta name="color-scheme" content="dark" />
            <meta name="supported-color-schemes" content="dark" />
        </Head>
        <Preview>{preview}</Preview>
        <Body style={{ backgroundColor: colors.page, margin: 0, padding: "32px 0", fontFamily: sans }}>
            <Container style={{ maxWidth: "560px", padding: "0 20px" }}>
                <Section style={{ padding: "8px 0 28px" }}>
                    <Text style={{ ...accent, color: colors.text, fontSize: "26px", lineHeight: "32px", margin: 0 }}>
                        Flucks
                    </Text>
                </Section>

                {children}

                <Hr style={{ borderColor: colors.border, margin: "36px 0 20px" }} />
                <Section>
                    <Text style={{ ...accent, color: colors.text, fontSize: "15px", lineHeight: "22px", margin: "0 0 8px" }}>
                        {SITE_TAGLINE}
                    </Text>
                    <Text style={{ color: colors.muted, fontSize: "12px", lineHeight: "20px", margin: 0 }}>
                        <Link href={SITE_URL} style={{ color: colors.text, textDecoration: "underline" }}>
                            {siteHost}
                        </Link>
                        {" · "}
                        {LOCATION}
                    </Text>
                    <Text style={{ color: colors.muted, fontSize: "12px", lineHeight: "20px", margin: "8px 0 0" }}>
                        This is an automated message sent from a no-reply address.
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);
