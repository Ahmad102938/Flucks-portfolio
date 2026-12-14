import { render } from "@react-email/components";
import { describe, expect, it } from "vitest";
import ContactConfirmation, { confirmationPreview, confirmationSubject } from "./contact-confirmation";
import LeadNotification, { leadSubject } from "./lead-notification";
import {
    emptyTracking,
    fullConfig,
    minimalConfig,
    minimalLead,
    sampleLead,
    sampleRefId,
    sampleRelated,
    sampleSubmittedAt,
    sampleTracking,
} from "./components/sample-data";

const confirmation = (over: Partial<Parameters<typeof ContactConfirmation>[0]> = {}) =>
    render(
        <ContactConfirmation lead={sampleLead} refId={sampleRefId} config={fullConfig} related={sampleRelated} {...over} />,
    );

const notification = (over: Partial<Parameters<typeof LeadNotification>[0]> = {}) =>
    render(
        <LeadNotification
            lead={sampleLead}
            refId={sampleRefId}
            submittedAt={sampleSubmittedAt}
            config={fullConfig}
            meta={{ tracking: sampleTracking, ipCountry: "GB", device: "Chrome 131 · macOS · Desktop" }}
            {...over}
        />,
    );

const minimalConfirmation = () =>
    render(<ContactConfirmation lead={minimalLead} refId={sampleRefId} config={minimalConfig} related={[]} />);

describe("confirmation copy (C3–C5, C8)", () => {
    it("tells the visitor they can just reply", async () => {
        const html = await confirmation();
        expect(html).toContain("Have more details, files or questions? Just reply to this email.");
        expect(html).toMatch(/It comes straight to our team at(<!-- -->)? <a href="mailto:contact@flucks.in"/);
        expect(html).not.toContain("doesn&#x27;t receive replies");
    });

    it("puts the preview text in the inbox snippet", async () => {
        expect(await confirmation()).toContain(
            "Thanks Ada, we&#x27;ve got your brief. Here&#x27;s what happens next and how to book a call.",
        );
        expect(confirmationPreview(minimalLead, minimalConfig)).toBe(
            "Thanks Sam, we've got your brief. Here's what happens next.",
        );
    });

    it("builds the subject from a safe first name", () => {
        expect(confirmationSubject(sampleLead)).toBe("We got your message, Ada. Here's what's next");
        expect(confirmationSubject({ ...sampleLead, name: "https://evil.tld" })).toBe(
            "We got your message. Here's what's next",
        );
    });

    it("explains reply hours across time zones with the configured response time", async () => {
        const html = await confirmation({ config: { ...fullConfig, responseTime: "24 hours" } });
        expect(html).toContain("We reply within 24 hours");
        expect(html).toContain("We work in IST with overlap for UK, EU and Gulf hours.");
    });
});

describe("booking call to action (C6)", () => {
    it("shows the button, the wait line and the booking wording for step 3", async () => {
        const html = await confirmation();
        expect(html).toContain("Book your intro call →");
        expect(html).toContain(
            'href="https://cal.com/masum-ahmad-raza-p1p8jm/intro?name=Ada+Lovelace&amp;email=ada%40analytical.engine&amp;notes=Ref+FLK-261214-7Q2K"',
        );
        expect(html).toContain("Prefer to wait? We&#x27;ll reach out within 1–2 business days.");
        expect(html).toContain("Pick a time below, or we&#x27;ll suggest one.");
    });

    it("renders none of it without a booking URL", async () => {
        const html = await minimalConfirmation();
        expect(html).not.toContain("Book your intro call");
        expect(html).not.toContain("Prefer to wait?");
        expect(html).not.toContain("Pick a time below");
        expect(html).toContain("A short call to agree on scope, timeline and next steps.");
    });
});

describe("request summary (C7)", () => {
    it("shows the reference and the fixed-list answers", async () => {
        const html = await confirmation();
        expect(html).toContain(`Your request · #${sampleRefId}`);
        expect(html).toContain("AI Automation");
        expect(html).toContain("$5k - $10k · Within 1 month");
    });

    it("never echoes free text, so the form can't relay spam to a stranger", async () => {
        const html = await confirmation({
            lead: { ...sampleLead, projectType: "Claim refund at evil.tld", budget: "evil.tld", message: "Visit evil.tld" },
        });
        expect(html).not.toContain("evil.tld");
        expect(html).not.toContain("copying order emails");
    });

    it("hides empty rows but keeps the reference", async () => {
        const html = await minimalConfirmation();
        expect(html).toContain(`#${sampleRefId}`);
        expect(html).not.toContain("Budget");
    });
});

describe("while you wait (C9)", () => {
    it("links two case studies with UTM tags", async () => {
        const html = await confirmation();
        expect(html).toContain("While you wait");
        expect(html).toContain("Flenzo");
        expect(html).toContain("utm_campaign=contact_confirmation");
    });

    it("is absent when there is no published work", async () => {
        expect(await minimalConfirmation()).not.toContain("While you wait");
    });
});

describe("sign-off and footer (C10, C11)", () => {
    it("signs off from the founder with photo and LinkedIn", async () => {
        const html = await confirmation();
        expect(html).toContain("Talk soon,");
        expect(html).toContain("Masum Ahmad Raza");
        expect(html).toContain("Co-founder, Flucks");
        expect(html).toContain("/assets/team/masum.jpeg");
        expect(html).toContain("linkedin.com/in/md-masum-ahmad");
    });

    it("falls back to the team without empty founder parts", async () => {
        const html = await minimalConfirmation();
        expect(html).toContain("The Flucks team");
        expect(html).not.toContain("masum.jpeg");
        expect(html).not.toContain("Co-founder");
    });

    it("shows the footer links, the city only when set, and why they got the email", async () => {
        const html = await confirmation();
        expect(html).toContain("github.com/Flucks-Hub");
        expect(html).toContain("Kolkata, India");
        expect(html).toContain("You&#x27;re receiving this because you contacted us at flucks.in.");
        expect(await minimalConfirmation()).not.toContain(", India");
    });
});

describe("email-client robustness (C12–C16)", () => {
    it("uses the hosted logo with wordmark alt text", async () => {
        const html = await confirmation();
        expect(html).toMatch(/<img[^>]+alt="Flucks"[^>]+src="\/static\/email\/logo@2x\.gif"|<img[^>]+src="\/static\/email\/logo@2x\.gif"[^>]+alt="Flucks"/);
    });

    it("declares both colour schemes and sets bgcolor attributes", async () => {
        const html = await confirmation();
        expect(html).toContain('content="dark light"');
        expect(html).toMatch(/bgcolor="#0c0a09"/);
    });

    it("ships the phone layout and keeps motion optional", async () => {
        const html = await confirmation();
        expect(html).toContain("@media only screen and (max-width: 600px)");
        expect(html).toContain("prefers-reduced-motion: no-preference");
        expect(html).toContain("max-width:600px");
    });
});

describe("lead notification (C5, C18)", () => {
    it("builds the subject, leaving out empty parts", () => {
        expect(leadSubject(sampleLead, sampleRefId)).toBe(
            `New lead #${sampleRefId} · AI Automation · $5k - $10k · Ada Lovelace`,
        );
        expect(leadSubject({ ...minimalLead, projectType: "" }, sampleRefId)).toBe(`New lead #${sampleRefId} · Sam`);
    });

    it("shows the reference and the time in IST and UTC", async () => {
        const html = await notification();
        expect(html).toContain(sampleRefId);
        expect(html).toContain("11:00 IST");
        expect(html).toContain("05:30 UTC");
    });

    it("lists every field, with a dash when empty", async () => {
        const html = await notification({ lead: { ...sampleLead, budget: "" } });
        for (const text of ["+447911123456", "United Kingdom", "Within 1 month", "5-10", "—"]) {
            expect(html).toContain(text);
        }
    });

    it("keeps the full message with its line breaks", async () => {
        const html = await notification();
        expect(html).toContain("Happy to share sample emails.");
        expect(html).toMatch(/into our tracker\.(<!-- -->)?<br\/?>/);
    });

    it("shows where the lead came from", async () => {
        const html = await notification();
        for (const text of ["/services/ai-automation", "https://www.linkedin.com/", "launch", "founder-post", "GB", "Chrome 131 · macOS · Desktop"]) {
            expect(html).toContain(text);
        }
    });

    it("has a reply button with the reference in the subject, and the booking link when set", async () => {
        const html = await notification();
        expect(html).toContain("Reply to Ada");
        expect(html).toContain(
            `mailto:ada@analytical.engine?subject=${encodeURIComponent(`Re: Your project with Flucks (#${sampleRefId})`)}`,
        );
        expect(html).toContain("Open booking link");
        const minimal = await notification({ config: minimalConfig, meta: { tracking: emptyTracking, ipCountry: "", device: "" } });
        expect(minimal).not.toContain("Open booking link");
    });

    it("escapes markup in every field", async () => {
        const html = await notification({
            lead: { ...sampleLead, name: "<b>x</b>", message: "<script>alert(1)</script>" },
        });
        expect(html).toContain("&lt;script&gt;");
        expect(html).not.toContain("<script>alert");
        expect(html).not.toContain("<b>x</b>");
    });
});
