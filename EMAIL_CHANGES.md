# Contact email upgrade: change log

Branch `email/upgrade` (from `version1`). The audit that came before this is in `EMAIL_AUDIT.md`.
Screenshots of every variant at 320, 375, 414, 600 and 900px are in `docs/email-previews/`
(re-create them with `npm run email:previews`).

**Decisions you made at the audit** (they override the brief where the two differ):
- **D1:** the confirmation repeats only answers picked from the form's fixed lists, never the message.
- **D2:** CSS motion plus an animated GIF logo, kept minimal.
- **D3:** add a working Timeline field.
- **D4:** a failed lead alert still shows the visitor an error.
- **D5:** project titles live in the code.
- **D6:** the rate limit stays at 5/hour.
- **D7:** the founder comes from the about page.

**Verification for every item:** 122 automated tests (`npm test`), `tsc --noEmit`, `npm run lint` (0 errors; the 27 warnings were already there) and `npm run build` all pass.

---

## Group A: sending, replies, friction

### C1 · Confirmation sender and reply-to
- **What:**
  - The confirmation is sent from `Flucks <contact@flucks.in>`, with Reply-To `contact@flucks.in`.
  - Both values are read from `EMAIL_FROM` / `EMAIL_REPLY_TO`.
  - New `lib/email/config.ts` holds every email setting in one place. Blank values count as unset, and URLs must be http(s).
- **Why:** the lead can just press Reply. A no-reply address adds friction.
- **Files:** `lib/email/config.ts` (+ test), `lib/mailer.ts`
- **Before → after:** `from: EMAIL_FROM || "Flucks <no-reply@flucks.in>"` → `from: config.from` (default `Flucks <contact@flucks.in>`), `replyTo: config.replyTo`
- **Verified:** `config.test.ts` checks the defaults and overrides. `mailer.test.ts` checks *"sends the confirmation from and with Reply-To contact@flucks.in"*.

### C2 · Lead alert sender, recipient and reply-to
- **What:**
  - `from: Flucks Leads <contact@flucks.in>`. It reuses the address from `EMAIL_FROM`.
  - `to:` is `LEAD_NOTIFICATION_TO`, falling back to the older `EMAIL_TO` and then `contact@flucks.in`.
  - `replyTo:` is the lead's address.
- **Why:** when the team presses Reply, the answer goes straight to the client.
- **Files:** `lib/email/config.ts`, `lib/mailer.ts`
- **Verified:** *"sends the lead alert to the team with Reply-To set to the lead"* and *"falls back to EMAIL_TO…"*

### C3 · "Doesn't receive replies" box rewritten
- **Before:** *"For further communication, write to contact@flucks.in. This address doesn't receive replies."*
- **After:** *"Have more details, files or questions? Just reply to this email. It comes straight to our team at contact@flucks.in."* It keeps the same bordered box.
- **Files:** `emails/contact-confirmation.tsx`
- **Verified:** *"tells the visitor they can just reply"*

### C4 · Preview text
- **After:** *"Thanks {firstName}, we've got your brief. Here's what happens next and how to book a call."*
  - Without a booking URL, the ending becomes *"…Here's what happens next."*, so the inbox never promises a button that isn't in the email.
  - When the name doesn't look like a name, the greeting becomes "Thanks, we've got your brief."
- **Files:** `emails/contact-confirmation.tsx` (`confirmationPreview`)
- **Verified:** *"puts the preview text in the inbox snippet"*

### C5 · Subjects
- **Confirmation:** `Thanks for reaching out to Flucks` → `We got your message, {firstName}. Here's what's next`. It becomes `We got your message. Here's what's next` when there's no usable first name.
- **Lead:** `New lead: {name} · {projectType}` → `New lead #{refId} · {projectType} · {budget} · {name}`. Empty parts are left out along with their separators.
- **Files:** `emails/contact-confirmation.tsx`, `emails/lead-notification.tsx`
- **Verified:** *"builds the subject from a safe first name"*, *"builds the subject, leaving out empty parts"*, and the mailer subject tests.

### C6 · "Book a call" button
- **What:**
  - A white pill **"Book your intro call →"** links to `NEXT_PUBLIC_BOOKING_URL`.
  - Under it: *"Prefer to wait? We'll reach out within {responseTime}."*
  - Step 3 reads *"Pick a time below, or we'll suggest one."* only when the button is shown.
  - Without the URL, none of these render.
- **Files:** `emails/contact-confirmation.tsx`, `emails/components/email-layout.tsx` (`button` style)
- **Verified:** *"shows the button, the wait line and the booking wording"* and *"renders none of it without a booking URL"*. Screenshots: `confirmation-full-*` vs `confirmation-minimal-*`.

## Group B: trust content

### C7 · Reference ID and request summary
- **What:**
  - The server generates a reference `FLK-YYMMDD-XXXX` (IST date, 4 random base36 characters from `crypto.randomInt`). The same ID appears in both emails and in the lead subject.
  - The confirmation shows **"YOUR REQUEST · #ref"** with the project type and "Budget · Timeline".
- **Ruling (D1):**
  - The message excerpt and any free text ("Others", custom types) are **not** echoed, so the form can't be used to send a stranger a message signed by contact@flucks.in.
  - A row appears only when its value is one of the form's own options (`lib/contact/options.ts`).
  - The block keeps the reference even when there are no rows.
- **Files:** `lib/email/format.ts` (`makeRefId`), `lib/contact/options.ts`, `app/api/contact/route.ts`, `emails/contact-confirmation.tsx`
- **Verified:** `format.test.ts` (IST date rollover), *"shows the reference and the fixed-list answers"*, *"never echoes free text…"* and *"hides empty rows but keeps the reference"*

### C8 · Response time and time zones
- **Step 2 title:** `We reply within {RESPONSE_TIME}`, defaulting to "1–2 business days".
- **Step 2 description:** *"You get a personal reply with questions or first ideas. We work in IST with overlap for UK, EU and Gulf hours."*
- **Verified:** *"explains reply hours across time zones…"*

### C9 · While you wait
- **What:** two case-study cards (title →, one line) chosen by project type:
  - AI → Flenzo and VideoLab
  - App → Dreamblend and Music Streaming
  - Web → Urban Guest and Registration
  - Anything else → the first two published projects
- **Which projects qualify:** only published projects with a written case study (`isIndexable`).
- **Links:** absolute `https://flucks.in/works/<slug>`, with `?utm_source=email&utm_medium=transactional&utm_campaign=contact_confirmation`.
- **When hidden:** the whole section is hidden when nothing qualifies.
- **Ruling (D5):** added `title` to the six entries in `constants/projects.ts` (copied from the Cloudinary titles), so sending an email never waits on Cloudinary.
- **Files:** `lib/email/related-work.ts` (+ test), `constants/projects.ts`, `emails/contact-confirmation.tsx`
- **Verified:** `related-work.test.ts` covers each mapping, the fallback, the UTM URL, and that in-progress projects never appear.

### C10 · Founder sign-off
- **What:** *"Talk soon,"*, then a 48px round photo, **Masum Ahmad Raza**, and *"Co-founder, Flucks · LinkedIn"*.
- **Source (your instruction):**
  - Name, title and photo come from the about page (`constants/about.ts`); LinkedIn comes from the footer (`constants/footer.ts`).
  - `FOUNDER_*` env vars override any of them.
  - Each part hides when its value is missing. With no name at all, the sign-off is "The Flucks team".
- **The tagline:** stays under the sign-off.
- **Files:** `lib/email/config.ts`, `emails/contact-confirmation.tsx`
- **Verified:** *"signs off from the founder…"* and *"falls back to the team without empty founder parts"*

### C11 · Footer
- **What:**
  - Under a thin divider: `flucks.in · LinkedIn · GitHub` (absolute links from the footer constants).
  - `{COMPANY_CITY}, India`, only when the city is set.
  - The reason line *"You're receiving this because you contacted us at flucks.in."* The lead alert says *"Sent by the contact form on flucks.in."* instead.
- **Files:** `emails/components/email-layout.tsx`
- **Verified:** *"shows the footer links, the city only when set…"*

## Group C: works in every email client

### C12 · Logo image, animated (D2)
- **What:**
  - `scripts/build-email-logo.mjs` (`npm run email:logo`) builds both assets from the site's brand mark `public/assets/logo3.png` with `sharp`, which ships with Next.js, so no new dependency.
  - `public/email/logo@2x.png` (2.8 KB): the white F on a dark rounded tile, 96px shown at 48px.
  - `public/email/logo@2x.gif` (10.7 KB): the same tile. A single soft cyan-to-violet glint (from the neon logo) passes over the F, then it rests for about 5 seconds.
  - Frame 1 is the clean static mark, which is all Outlook desktop shows.
- **Why a tile:** the white-on-transparent mark would disappear when Gmail or Outlook force a light background.
- **In the emails:** the GIF sits next to a live-text italic "Flucks" wordmark. Its `alt="Flucks"` is styled like the wordmark for clients that block images. The URL is `EMAIL_ASSET_BASE_URL` (default `https://flucks.in`) + `/email/logo@2x.gif`.
- **Note:** the attached screenshot couldn't be read (macOS blocks that temp folder), so the logo is built from the mark the site already uses.
- **Verified:** *"uses the hosted logo with wordmark alt text"*, plus a visual check of the GIF frames.

### C13 · Font fallbacks
- **Serif:** `Georgia, 'Times New Roman', serif` → `Georgia, 'Times New Roman', Times, serif`
- **Sans:** unchanged (it already matched the brief).
- **Colours:** every text element now sets its colour explicitly.

### C14 · A dark background that survives every client
- **What:**
  - `bgcolor="#0c0a09"` on the outer wrapper and the card table, as well as inline `background-color`.
  - `color-scheme` / `supported-color-schemes` set to `dark light`.
  - Explicit colours on all text and links.
  - Buttons are white text on dark, or dark text on white, never relying on inherited colour.
- **Files:** `emails/components/email-layout.tsx`
- **Verified:** *"declares both colour schemes and sets bgcolor attributes"*. Forced-colour behaviour has to be checked in real clients; see C16.

### C15 · Spacing
- **What:**
  - The content now sits in a bordered card with **40px** padding on all sides on desktop and **28px top/bottom, 24px sides** on phones.
  - 24px between blocks and 32px between sections.
  - The wordmark no longer touches the top, and the tagline and footer have room at the bottom.
- **Verified:** screenshots.

### C16 · Responsive layout
- **What:**
  - The outer wrapper is 100% wide. The card is `max-width: 600px; width: 100%`, centred.
  - A `<style>` block with `@media only screen and (max-width: 600px)` adds:
    - card padding of 28/24px
    - heading 32 → 26px (line height 38 → 32)
    - body text 16px
    - full-width buttons (14px vertical padding plus 20px line, so a ≥48px tap target)
    - stacked "While you wait" cards and lead-detail rows
    - `word-break` on long emails and URLs
  - Desktop keeps the inline layout.
- **Animation (D2):**
  - It lives in its own `<style>` block, so a client that drops animation keeps the responsive rules.
  - The header, heading, summary, steps and CTA fade and rise in, 700ms, staggered by 120ms.
  - It only runs under `prefers-reduced-motion: no-preference`. Clients without CSS animation (Gmail web/Android, Outlook) show the finished design.
- **Verified:** *"ships the phone layout and keeps motion optional"*. Screenshots at 320/375/414/600/900 for all four variants. The screenshots use reduced motion so they show the finished state.
- **Check by hand:**
  - Gmail web
  - Gmail app (iOS and Android)
  - Apple Mail (iOS and macOS): the one where the animation plays
  - Outlook web
  - Outlook desktop (Windows)
  - Yahoo

### C17 · Plain-text version
- **What:** both emails are rendered twice (HTML, and `render(…, { plainText: true })`) and sent with `text`. Links are written out, e.g. `Book your intro call → https://…`. The lead alert's buttons sit in separate cells so their text doesn't run together.
- **Files:** `lib/mailer.ts`
- **Verified:** *"adds a readable plain-text part with links written out"*, plus a read-through of both texts.

## Group D: lead alert and the form

### C18 · A more useful lead alert
- **Shows:**
  - The ref and the received time in IST and UTC.
  - Name, email, phone (E.164 with the country code), country, project type, pages, budget, **timeline**, preferred reply.
  - The full message, escaped, with line breaks as `<br>` because Outlook ignores `pre-wrap`.
  - Source page, referrer, UTM source/medium/campaign/term/content, IP country (from `x-vercel-ip-country`, two letters only), and a device summary such as "Chrome 131 · macOS · Desktop".
- **Buttons:**
  - **"Reply to {firstName}"**: `mailto:` with the subject prefilled as `Re: Your project with Flucks (#ref)`.
  - **"Open booking link"**: only when it's set.
- **On phones:** rows stack as label over value.
- **Files:** `emails/lead-notification.tsx`, `lib/email/user-agent.ts` (+ test), `app/api/contact/route.ts`
- **Extra safety:** the email check now rejects `? & = < > ( ) [ ] , ; : " \`, so a typed address can't add parameters to the Reply link.
- **Verified:** six lead-notification tests, plus route tests for the IP country and device.

### C19 · Source page and UTMs, invisibly
- **What:**
  - `components/attribution-capture.tsx` (mounted in `app/layout.tsx`, renders nothing) saves UTMs and the first outside referrer to `sessionStorage` on every page load. New UTMs replace old ones; the referrer is first-touch.
  - On submit, the form attaches `sourcePage`, `referrer` and `utm`.
  - The server keeps them as optional strings: URLs must be http(s) and ≤500 characters, UTMs ≤200. Bad values become empty; they never fail the form.
- **Files:** `lib/contact/attribution.ts` (+ test), `lib/contact/lead.ts` (`parseTracking`), `components/ui/lets-connect.tsx`
- **Verified:** `attribution.test.ts` and the `parseTracking` tests.

### C20 · Spam protection
- **Honeypot:** already in place (`hp_check`, hidden, `tabIndex=-1`, autofill-proof).
- **Time-to-submit (new):**
  - The form measures how long it was open, with the browser's own clock, and sends `formElapsedMs`.
  - Under 3 seconds gets a fake success and nothing is sent.
  - It's measured in the browser so a wrong clock on someone's computer can't make a person look like a bot. A missing value is allowed.
- **Rate limit:** kept at 5 per IP per **hour** (D6). It's in memory, and the comment notes it's per instance on Vercel.
- **Verified:**
  - *"treats a form submitted within 3 seconds as a bot"*
  - *"still accepts a submission without timing data"*
  - the honeypot and rate-limit tests
  - *"does not count rejected submissions toward the limit"*

### D3 · Timeline field (your decision)
- **What:**
  - A **Timeline** pill row under Budget: ASAP, Within 1 month, 1–3 months, 3–6 months, Flexible.
  - It's built from one `PillGroup` component shared with Budget, so the two look and animate identically.
  - Clicking a selected pill clears it (both answers are optional).
  - It's sent as `timeline`, validated on the server, and shown in both emails.
- **Files:** `components/ui/lets-connect.tsx`, `lib/contact/options.ts`, `lib/contact/lead.ts`
- **To revisit:** the option wording lives in `TIMELINES` in `lib/contact/options.ts`. Change it there and the form and emails follow.

## Supporting work
- **Previews:**
  - `PreviewProps` with a full fictional lead on both templates.
  - `emails/*-minimal.tsx` with only the required fields and no optional config. All of it comes from `emails/components/sample-data.ts`.
  - `emails/static/` links to `public/email` and `public/assets/team`, so `npm run email:dev` shows the real logo and photo.
- **Parallel sending:** `Promise.allSettled`. Each failure is logged separately with the ref ID.
- **Failure behaviour (D4):**
  - The lead alert fails → the visitor sees an error and can retry (logged).
  - The confirmation fails → the visitor still sees success (logged).

## Not done / open
- **The preview's Linter, Compatibility and Spam tabs:**
  - They run inside the preview UI, so I couldn't drive them from here.
  - Compatibility needs a package that isn't installed, and Spam sends the email to react.email's servers.
  - To check them: `npm run email:dev`, open each template, then open the tabs at the bottom.
  - Expected compatibility warnings, by design:
    - `animation` / `@keyframes`: Apple Mail only
    - `border-radius` and `max-width`: Outlook desktop squares the corners and uses the inline width
    - `@media`: no Outlook desktop
- **A real send:** needs flucks.in verified in Resend (see `OWNER_TODO.md`). The commands are in the summary.
