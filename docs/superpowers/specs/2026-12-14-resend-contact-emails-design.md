# Contact form emails on Resend: design

## Intent
Replace Gmail SMTP (Nodemailer) with Resend. Every contact form submission sends two on-brand emails:
1. **Confirmation** to the visitor, so they know the message arrived.
2. **Lead alert** to Flucks, with every field the visitor filled in.

Both emails should look like the site: dark, white Geist-style sans, italic Fraunces accents, and a real header and footer.

## Goals / non-goals / anti-goals
- Goal: professional, consistent emails that render well in Gmail, Apple Mail and Outlook.
- Goal: the visitor gets a clear way to continue the conversation (contact@flucks.in).
- Non-goal: marketing emails, newsletters, or storing leads in a database.
- Anti-goal: a form that strangers can use to send emails to other people's inboxes.

## Approaches
- **A. React Email components rendered by Resend (chosen).** Email-safe output, a shared layout for both emails, and local preview.
- B. Hand-written HTML strings: no dependencies, but fragile and hard to keep consistent.
- C. Resend dashboard templates: the design would live outside the repo and wouldn't be versioned.

## Decided
- Sender: `Flucks <no-reply@flucks.in>`. The owner verifies flucks.in in Resend.
- Confirmation: Reply-To is `contact@flucks.in`. The body tells the visitor to write to contact@flucks.in for further communication.
- Lead alert: goes to `EMAIL_TO`. Reply-To is the visitor's email, so Reply answers them directly.
- Nodemailer and `@types/nodemailer` are removed. `resend` and `@react-email/components` are added, plus `react-email` as a dev dependency for previews.

## Builder's calls (proposed, open to correction)
- **Files:** `emails/components/email-layout.tsx` (shared header, footer and colors), `emails/contact-confirmation.tsx`, `emails/lead-notification.tsx`. `lib/mailer.ts` becomes the Resend client plus `sendContactEmails(lead)`.
- **Env:** `RESEND_API_KEY`, `EMAIL_FROM` (default `Flucks <no-reply@flucks.in>`) and `EMAIL_TO` (kept). `EMAIL_USER` and `EMAIL_PASS` go away.
- **Look:** page background `#0c0a09` (the site's dark stone), card `#1c1917`, hairline borders `#292524`, text `#fafaf9`, muted text `#a8a29e`. Web fonts don't load in most email clients, so the sans falls back to the system font and the serif accent to Georgia italic. The header shows a text wordmark "Flucks" (the repo has no logo image). A `color-scheme: dark` meta tag limits Gmail's color inversion.
- **Confirmation content:** "Thanks, *{first name}*." followed by a summary card of what they sent and three "what happens next" steps (we review → we reply within 1–2 business days → kickoff call). Then a highlighted box: "For further communication, write to contact@flucks.in". The footer has the tagline, a flucks.in link, the location, and a note that this is an automated no-reply address.
- **Lead alert content:** subject `New lead: {name} · {projectType}`, a details table with every field (blank fields show "—"), the message in a quoted block, a "Reply to {name}" button, and the submission time in IST.
- **Sending:** both emails send in parallel. If the lead alert fails, the API returns 500, because losing a lead is what matters. If only the confirmation fails, the error is logged and the form still succeeds.
- **Abuse guard:**
  - A hidden honeypot field in the form. A filled-in honeypot gets a silent fake success.
  - A best-effort in-memory limit of 5 submissions per IP per hour, answered with a 429. It's per server instance on Vercel, which is good enough for a portfolio site.
- **Safety:** all user text renders through React, so it's escaped. That fixes the current markup-injection issue.
- **Preview:** an `email:dev` npm script opens React Email's preview server with sample data.

## Owner tasks (outside the code)
Create a Resend account, add flucks.in, add the DNS records it lists, create an API key, and set `RESEND_API_KEY` / `EMAIL_TO` (and optionally `EMAIL_FROM`) locally and on Vercel.
