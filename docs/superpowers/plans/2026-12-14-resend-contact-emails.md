# Resend Contact Emails Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every contact form submission sends a branded confirmation to the visitor and a branded lead alert to Flucks through Resend. This replaces Gmail SMTP/Nodemailer.

**Architecture:** Input checks and the rate limiter are pure modules in `lib/contact/`. The two emails are React Email components that share one layout in `emails/`. `lib/mailer.ts` wraps the Resend SDK and exposes `sendContactEmails(lead)`. `app/api/contact/route.ts` connects them: parse, then honeypot, then rate limit, then send.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, `resend`, `@react-email/components`, `react-email` (dev, for previews), `vitest` (dev, new: the repo has no test runner yet).

**Spec:** `docs/superpowers/specs/2026-12-14-resend-contact-emails-design.md`

## Global Constraints

- Sender: `EMAIL_FROM` env, default `Flucks <no-reply@flucks.in>`.
- Confirmation goes to the visitor, with Reply-To `contact@flucks.in` (use `CONTACT_EMAIL` from `constants/site.ts`, don't hard-code it).
- Lead alert goes to `EMAIL_TO`, with Reply-To set to the visitor's email.
- Env vars: `RESEND_API_KEY`, `EMAIL_FROM` (optional), `EMAIL_TO`. `EMAIL_USER` and `EMAIL_PASS` are removed everywhere.
- Remove `nodemailer` and `@types/nodemailer`.
- Colors: page background `#0c0a09`, card `#1c1917`, border `#292524`, text `#fafaf9`, muted text `#a8a29e`. Sans uses the system stack. The serif accent is `Georgia, serif` in italic. Include a `<meta name="color-scheme" content="dark">` tag.
- Header wordmark: the text "Flucks" (no image).
- Lead subject: `New lead: {name} · {projectType}`.
- Blank lead fields render as `—`. Submission time is shown in IST (`Asia/Kolkata`).
- Rate limit: 5 submissions per IP per rolling hour, in memory; the 6th gets 429.
- A filled-in honeypot gets `{ success: true }` with status 200 and sends nothing.
- If the lead alert fails, the response is 500. If only the confirmation fails, log it and respond 200.
- All user text renders through React. No string-built HTML.

## Review Focus

1. **CR/LF or very long text in `name`/`projectType`** goes into the subject line. Expected: newlines collapse to spaces and the subject stays one line (the test lives in Task 1, in `parseLead`).
2. **Non-JSON body, or fields that aren't strings** (e.g. `name: {}`, or an array). Expected: 400 with "Invalid request", never 500 (Task 1 `parseLead`, and Task 4's route test for a non-JSON body).
3. **A huge message** (e.g. 1 MB). Expected: 400. Caps: name 100, email 254, message 5000, every other field 200 chars (Task 1).
4. **`x-forwarded-for` missing, or carrying a chain like `"1.2.3.4, 10.0.0.1"`.** Expected: the key is the first IP, falling back to `"unknown"`; one visitor never gets a separate bucket per proxy (Task 4).
5. **`RESEND_API_KEY` or `EMAIL_TO` not set.** Expected: a clear console error and 500, not a crash at import time that breaks the build (Task 3).

---

### Task 1: Test runner, lead parsing, rate limiter

**Files:**
- Modify: `package.json` (add `vitest` dev dep and `"test": "vitest run"`)
- Create: `vitest.config.ts` (resolve `@` to the repo root, `environment: "node"`)
- Create: `lib/contact/lead.ts`, `lib/contact/rate-limit.ts`
- Test: `lib/contact/lead.test.ts`, `lib/contact/rate-limit.test.ts`

**Interfaces:**
- Produces:
  - `type Lead = { name: string; email: string; phone: string; country: string; projectType: string; numberOfPages: string; budget: string; message: string; preferredResponseMethod: string }`. Every field is a trimmed string, and `""` means blank.
  - `parseLead(body: unknown): { ok: true; lead: Lead } | { ok: false; error: string }`
  - `isHoneypotFilled(body: unknown): boolean`. True when `body.website` is a non-empty string.
  - `createRateLimiter(opts: { limit: number; windowMs: number; now?: () => number }): { hit(key: string): boolean }`. `hit` returns false when the call is over the limit.

- [ ] **Step 1: Write failing tests** (`lead.test.ts`)
  - A valid body returns `ok: true`, with trimmed fields and missing optional fields set to `""`.
  - A missing `name`, `email` or `projectType` returns the error `"Missing required fields"`.
  - `email: "nope"` returns the error `"Invalid email format"`.
  - `phone: "123"` returns the error `"Invalid phone number"` (via `isValidPhoneNumber` from `libphonenumber-js`).
  - `name: "A\r\nBcc: x@y.z"` gives `lead.name === "A Bcc: x@y.z"`, with no `\r` or `\n` in name or projectType. `message` keeps its newlines.
  - `name: {}`, `body = null`, and `body = []` each return the error `"Invalid request"`.
  - `message` of 5001 chars returns the error `"Message is too long"`. `name` of 101 chars returns `"Name is too long"`.
  - `isHoneypotFilled({ website: "x" }) === true`. `isHoneypotFilled({}) === false`.

- [ ] **Step 2: Write failing tests** (`rate-limit.test.ts`) with a fake `now`
  - Five calls to `hit("a")` return true and the sixth returns false.
  - `hit("b")` still returns true after `"a"` is blocked.
  - After `now` moves forward by `windowMs + 1`, `hit("a")` returns true again.
  - Expired keys get pruned: after the window passes, a 1000-key burst followed by a sweep leaves the internal size bounded. Expose a `size()` method for tests only, or prune on each `hit`.

- [ ] **Step 3: Run** `npm i -D vitest && npx vitest run lib/contact`. Expected: FAIL (modules not found).

- [ ] **Step 4: Implement** `lib/contact/lead.ts` and `lib/contact/rate-limit.ts`. The rate limiter keeps a `Map<string, number[]>` of timestamps, drops entries outside the window on each `hit`, and deletes keys whose list becomes empty.

- [ ] **Step 5: Run** `npx vitest run lib/contact`. Expected: all pass.

- [ ] **Step 6: Commit** `feat(contact): lead parsing and rate limiter with tests`

### Task 2: Email templates

**Files:**
- Create: `emails/components/email-layout.tsx`, `emails/contact-confirmation.tsx`, `emails/lead-notification.tsx`
- Modify: `package.json` (deps `@react-email/components`; dev dep `react-email`; script `"email:dev": "email dev --dir emails --port 3030"`)
- Modify: `vitest.config.ts` if JSX needs `esbuild: { jsx: "automatic" }`
- Test: `emails/emails.test.tsx`

**Interfaces:**
- Consumes: `Lead` from `@/lib/contact/lead`. `CONTACT_EMAIL`, `SITE_URL`, `SITE_TAGLINE`, `LOCATION` from `@/constants/site`.
- Produces:
  - `EmailLayout({ preview: string; children: ReactNode })`: header wordmark, footer with tagline, flucks.in link, location, and the no-reply note.
  - `ContactConfirmation({ lead: Lead })` (default export). Also export `PreviewProps` with sample data.
  - `LeadNotification({ lead: Lead; submittedAt: Date })` (default export). Also export `PreviewProps`.
  - `leadSubject(lead: Lead): string` in `emails/lead-notification.tsx` returns `` `New lead: ${lead.name} · ${lead.projectType}` ``.

- [ ] **Step 1: Write failing tests.** Render each email with `render()` from `@react-email/components`.
  - Confirmation HTML contains `Thanks,` and the first name only (`"Ada"` from `"Ada Lovelace"`), plus `contact@flucks.in` and `For further communication`. It contains the three next-step labels (review, reply within 1–2 business days, kickoff call) and `color-scheme`.
  - Lead HTML for a lead with `budget: ""` contains `—`. It contains `mailto:` plus the visitor's email in the reply button, and `Reply to Ada Lovelace`.
  - Lead HTML for `submittedAt = new Date("2026-12-14T05:30:00Z")` contains `11:00` (IST).
  - Escaping: `message: "<script>alert(1)</script>"` renders as `&lt;script&gt;` and never as a raw `<script>alert`. Test this in both emails.
  - `leadSubject({...name:"Ada", projectType:"Website"})` returns `"New lead: Ada · Website"`.

- [ ] **Step 2: Run** `npx vitest run emails`. Expected: FAIL.

- [ ] **Step 3: Implement** the layout and the two emails using React Email primitives (`Html`, `Head`, `Body`, `Container`, `Section`, `Text`, `Link`, `Button`, `Hr`, `Preview`) with inline styles and the Global Constraints colors. Format the IST time with `Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })`.

- [ ] **Step 4: Run** `npx vitest run emails`. Expected: pass. Then run `npm run email:dev`, open `localhost:3030`, check both emails look right, and stop the server.

- [ ] **Step 5: Commit** `feat(emails): branded confirmation and lead alert templates`

### Task 3: Resend mailer

**Files:**
- Modify (rewrite): `lib/mailer.ts`
- Modify: `package.json` (add `resend`; remove `nodemailer` and `@types/nodemailer`)
- Test: `lib/mailer.test.ts` (mock `resend` with `vi.mock`)

**Interfaces:**
- Consumes: `Lead`. `ContactConfirmation`, `LeadNotification` and `leadSubject` from Task 2.
- Produces: `sendContactEmails(lead: Lead, opts?: { now?: Date }): Promise<void>`. It throws if the lead alert fails. It logs a confirmation failure with `console.error` and does not throw.

- [ ] **Step 1: Write failing tests**
  - Both sends start before either one resolves (parallel): assert `emails.send` was called twice before resolving the first mock promise.
  - Lead call: `to: [EMAIL_TO]`, `replyTo: lead.email`, `from` equals `EMAIL_FROM`, or `Flucks <no-reply@flucks.in>` when that's unset, and `subject: leadSubject(lead)`.
  - Confirmation call: `to: [lead.email]`, `replyTo: "contact@flucks.in"`, subject `Thanks for reaching out to Flucks`.
  - Resend returns `{ error }` for the lead alert, so `sendContactEmails` rejects. Note: the Resend SDK returns `{ data, error }` instead of throwing, so check `error`.
  - Resend returns `{ error }` for the confirmation only, so the call resolves and `console.error` was called.
  - With `RESEND_API_KEY` unset, the call rejects with a message containing `RESEND_API_KEY`. With `EMAIL_TO` unset, it rejects with a message containing `EMAIL_TO`. Importing the module must not throw.

- [ ] **Step 2: Run** `npx vitest run lib/mailer.test.ts`. Expected: FAIL.

- [ ] **Step 3: Implement.** Create the `Resend` client lazily inside the function, after the env checks. Pass the React element to `resend.emails.send({ react })`. Use `Promise.allSettled` for the two sends.

- [ ] **Step 4: Run** `npm uninstall nodemailer @types/nodemailer && npm i resend && npx vitest run`. Expected: all pass. Then `grep -rn nodemailer app components lib` should return nothing.

- [ ] **Step 5: Commit** `feat(mailer): send contact emails through Resend`

### Task 4: API route, honeypot field, env and owner docs

**Files:**
- Modify (rewrite body): `app/api/contact/route.ts`
- Modify: `components/ui/lets-connect.tsx`: add a hidden honeypot input `name="website"` to the form state, the reset object and the JSX. Wrap it in a `div` with `aria-hidden="true"` and `className="absolute -left-[9999px] h-0 w-0 overflow-hidden"`, and give the input `tabIndex={-1}` and `autoComplete="off"`. Show `Too many messages. Please try again in a bit.` when the response is 429.
- Modify: `.env` (swap `EMAIL_USER`/`EMAIL_PASS` for `RESEND_API_KEY=` and keep `EMAIL_TO`). Create `.env.example` with the three variables and no values.
- Modify: `OWNER_TODO.md`: add the Resend owner steps from the spec.
- Test: `app/api/contact/route.test.ts` (mock `@/lib/mailer`)

**Interfaces:**
- Consumes: `parseLead`, `isHoneypotFilled`, `createRateLimiter` (Task 1) and `sendContactEmails` (Task 3).
- Produces: `POST(req: Request): Promise<Response>`. The module creates one limiter: `createRateLimiter({ limit: 5, windowMs: 60 * 60 * 1000 })`. The client key is the first entry of `x-forwarded-for` (trimmed), then `x-real-ip`, then `"unknown"`.

- [ ] **Step 1: Write failing tests** (call `POST(new Request(...))` directly, and reset modules between tests so the limiter is fresh)
  - Valid body: 200 `{ success: true }`, and `sendContactEmails` was called once with the parsed lead.
  - Invalid email: 400 `{ error: "Invalid email format" }`.
  - Body `"not json"`: 400 `{ error: "Invalid request" }`.
  - Body with `website: "spam"`: 200 `{ success: true }`, and `sendContactEmails` was not called.
  - Six valid posts from `x-forwarded-for: "1.2.3.4, 10.0.0.1"` give five 200s, then 429 `{ error: "Too many requests" }`. A seventh from `"5.6.7.8"` gets 200.
  - When `sendContactEmails` rejects, the response is 500 `{ error: "Internal Server Error" }`.
  - Order: a honeypot hit doesn't use up the rate limit (the honeypot check runs before the limiter).

- [ ] **Step 2: Run** `npx vitest run app`. Expected: FAIL.

- [ ] **Step 3: Implement the route** in this order: `req.json()` (a parse failure returns 400 `Invalid request`), then honeypot, then rate limit, then `parseLead`, then `sendContactEmails`. Then the form changes above.

- [ ] **Step 4: Verify**
  - `npx vitest run`: all pass.
  - `npx tsc --noEmit`, `npm run lint` and `npm run build`: no errors.
  - Manual check: with a real `RESEND_API_KEY` set, submit the form on `npm run dev`. Before flucks.in is verified, Resend only delivers to the account owner's address, so set `EMAIL_FROM="Flucks <onboarding@resend.dev>"` for this check. Both emails should arrive.

- [ ] **Step 5: Commit** `feat(contact): Resend route with honeypot and rate limit`
