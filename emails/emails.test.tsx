import { render } from "@react-email/components";
import { describe, expect, it } from "vitest";
import type { Lead } from "@/lib/contact/lead";
import ContactConfirmation from "./contact-confirmation";
import LeadNotification, { leadSubject } from "./lead-notification";

const lead: Lead = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    phone: "+919876543210",
    country: "India",
    projectType: "Website",
    numberOfPages: "5-10",
    budget: "",
    message: "Hello there",
    preferredResponseMethod: "email",
};

const submittedAt = new Date("2026-12-14T05:30:00Z");

describe("ContactConfirmation", () => {
    it("thanks the visitor by first name and points them at contact@flucks.in", async () => {
        const html = await render(<ContactConfirmation lead={lead} />);
        expect(html).toContain("Thanks,");
        expect(html).toContain("Ada");
        expect(html).not.toContain("Ada Lovelace");
        expect(html).toContain("For further communication");
        expect(html).toContain("contact@flucks.in");
    });

    it("lists the three next steps", async () => {
        const html = await render(<ContactConfirmation lead={lead} />);
        expect(html).toContain("We review your brief");
        expect(html).toContain("1–2 business days");
        expect(html).toContain("kickoff call");
    });

    it("asks mail clients to keep the dark scheme", async () => {
        const html = await render(<ContactConfirmation lead={lead} />);
        expect(html).toContain("color-scheme");
    });

    it("never echoes the visitor's free text, so it can't relay spam to a stranger", async () => {
        const html = await render(
            <ContactConfirmation
                lead={{ ...lead, projectType: "Claim refund at evil.tld", message: "Visit evil.tld now" }}
            />,
        );
        expect(html).not.toContain("evil.tld");
    });

    it.each([
        ["https://evil.tld", "there"],
        ["Claim-your-refund-at-our-website-today", "there"],
        ["<b>x</b>", "there"],
        ["José María", "José"],
        ["O'Neil", "O'Neil"],
    ])("greets %s as %s", async (name, greeting) => {
        const html = await render(<ContactConfirmation lead={{ ...lead, name }} />);
        expect(html).toMatch(new RegExp(`>${greeting.replace("'", "(&#x27;|')")}</span>`));
    });
});

describe("LeadNotification", () => {
    it("shows a dash for blank fields", async () => {
        const html = await render(<LeadNotification lead={lead} submittedAt={submittedAt} />);
        expect(html).toContain("—");
    });

    it("has a reply button that mails the visitor", async () => {
        const html = await render(<LeadNotification lead={lead} submittedAt={submittedAt} />);
        expect(html).toContain("mailto:ada@example.com");
        expect(html).toContain("Reply to Ada Lovelace");
    });

    it("shows the submission time in IST", async () => {
        const html = await render(<LeadNotification lead={lead} submittedAt={submittedAt} />);
        expect(html).toContain("11:00");
        expect(html).toContain("IST");
    });

    it("escapes markup the visitor typed", async () => {
        const html = await render(
            <LeadNotification
                lead={{ ...lead, message: "<script>alert(1)</script>" }}
                submittedAt={submittedAt}
            />,
        );
        expect(html).toContain("&lt;script&gt;");
        expect(html).not.toContain("<script>alert");
    });
});

describe("leadSubject", () => {
    it("names the lead and project type", () => {
        expect(leadSubject({ ...lead, name: "Ada", projectType: "Website" })).toBe(
            "New lead: Ada · Website",
        );
    });
});
