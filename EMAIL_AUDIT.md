# Email audit (Phase 0, read-only)

Audit date: 2026-12-14. Branch at audit time: `version1` (HEAD `39b962d`). Nothing below has been changed yet.

Legend: ✅ in place · ⚠️ partly / needs a decision · ❌ missing

---

## 1. Where the emails live

| | Status | Detail |
|---|---|---|
| Confirmation template | ✅ | `emails/contact-confirmation.tsx` |
| Lead notification template | ✅ | `emails/lead-notification.tsx` (also exports `leadSubject()`) |
| Shared components | ✅ | `emails/components/email-layout.tsx`: `EmailLayout`, plus the style tokens `colors`, `sans`, `serif`, `accent`, `card`, `heading`, `body`, `label` |
| Tests | ✅ | `emails/emails.test.tsx` (vitest, renders the real HTML) |
| Versions | ✅ | `@react-email/components` ^1.0.12, `react-email` ^6.11.20 (dev), `@react-email/ui` 6.11.20 (dev), `resend` ^6.44.0 |
| Preview server | ✅ | `npm run email:dev`, which runs `email dev --dir emails --port 3030` and serves http://localhost:3030. Both templates have `PreviewProps`, but only one sample each (a full lead). There is no minimal-fields sample yet. |

## 2. Sending code

| | Status | Detail |
|---|---|---|
| Form handler | ✅ | `app/api/contact/route.ts` (`POST`). Order: JSON parse → honeypot → `parseLead` → rate limit → `sendContactEmails` |
| Resend wrapper | ✅ | `lib/mailer.ts` `sendContactEmails(lead, { now })`, which creates the client lazily and checks env at call time |
| Parallel / failure | ⚠️ | Both emails send in parallel with `Promise.allSettled`. **A failed confirmation** is logged and the form still succeeds ✅. **A failed lead alert** makes the route return 500, so the visitor sees "Something went wrong". That was a deliberate spec decision so a lost lead is visible, but it conflicts with Rule 7, which says the reverse case must still show success. See Decision D4. |
| Config location | ❌ | Values are spread across `lib/mailer.ts` and `constants/site.ts`. There is no `lib/email/config.ts` yet (C1). |

Current values:

| | Confirmation | Lead alert |
|---|---|---|
| `from` | `EMAIL_FROM` or `Flucks <no-reply@flucks.in>` | same |
| `to` | the visitor's email | `EMAIL_TO` |
| `replyTo` | `contact@flucks.in` (`CONTACT_EMAIL`) | the visitor's email ✅ (already what C2 asks for) |
| `subject` | `Thanks for reaching out to Flucks` | `New lead: {name} · {projectType}` |
| `text` | ❌ not set. Resend only sends HTML (C17). | ❌ not set |

## 3. Environment variables (names only)

| In `.env` now | Read by code |
|---|---|
| `RESEND_API_KEY` | ✅ `lib/mailer.ts` |
| `EMAIL_TO` | ✅ `lib/mailer.ts`: the lead alert recipient |
| `EMAIL_FROM` (commented out) | ✅ optional sender override |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | not email related |

❌ Not present yet (requested by C1–C12): `EMAIL_REPLY_TO`, `LEAD_NOTIFICATION_TO`, `NEXT_PUBLIC_BOOKING_URL`, `RESPONSE_TIME`, `FOUNDER_NAME`, `FOUNDER_TITLE`, `FOUNDER_LINKEDIN`, `FOUNDER_PHOTO_URL`, `COMPANY_CITY`, `EMAIL_ASSET_BASE_URL`.

⚠️ C2 introduces `LEAD_NOTIFICATION_TO`, but `EMAIL_TO` already does that job and is already set locally. Proposal: read `LEAD_NOTIFICATION_TO`, falling back to `EMAIL_TO` and then to `contact@flucks.in`, so nothing breaks.

## 4. Form data

Form: `components/ui/lets-connect.tsx`. It validates by hand with no zod: the client in `validate()`, the server in `lib/contact/lead.ts` `parseLead()`.

| Field | Name | Validation (server) |
|---|---|---|
| Name | `name` | required, ≤100, line breaks collapsed |
| Email | `email` | required, ≤254, `^[^\s@]+@[^\s@]+\.[^\s@]+$` |
| Phone | `phone` | optional, `isValidPhoneNumber` (libphonenumber-js). **Already E.164 with the country code** (react-phone-number-input), e.g. `+919876543210` |
| Country | `country` | optional select (from the phone library's country list) or "Others" free text, ≤200 |
| Project type | `projectType` | required. The select offers `Web Design & Development`, `App Design & Development`, `AI Automation`, `AI Integration`, `AI Workflow`, plus "Others" free text. The server does **not** check against this list. |
| Pages | `numberOfPages` | optional select: `1-5`, `5-10`, `10-20`, `20+` |
| Budget | `budget` | optional pills: `< $1k`, `$1k - $3k`, `$3k - $5k`, `$5k - $10k`, `$10k+`. The server does not check against the list. |
| Message | `message` | optional, ≤5000, line breaks kept |
| Preferred reply | `preferredResponseMethod` | `email` / `whatsapp` |
| **Timeline** | ❌ **does not exist** | C7 and C18 mention "Timeline". See Decision D3. |

Spam protection:
- ✅ Honeypot: hidden field `hp_check`, `tabIndex={-1}`, `autoComplete="off"` and password-manager ignore attributes. A filled-in honeypot gets a fake 200 and nothing is sent.
- ✅ Rate limit: in memory, **5 per IP per hour**, keyed on the first `x-forwarded-for` hop. Rejected input doesn't count toward it.
- ❌ Minimum time-to-submit (C20.2).
- ❌ No captcha (and none is wanted).

## 5. What the lead notification shows now

Heading "New lead from *{name}*", the IST submission time, a details table (Name, Email, Phone, Country, Project type, Pages, Budget, Preferred reply, with "—" when empty), the full message in a quoted block with line breaks kept, and a **"Reply to {name}"** `mailto:` button with no prefilled subject.
❌ It doesn't show: a ref ID, UTC time, source page, referrer, UTMs, the Vercel IP country, a user-agent summary, or a booking link.

## 6. Responsiveness

| | Status | Detail |
|---|---|---|
| Container | ⚠️ | `Container` `maxWidth: 560px`, `padding: 0 20px`. React Email makes it a `width:100%` table, so it shrinks, but there's no card-level wrapper. |
| Media queries / `<style>` | ❌ | None. All styling is inline. |
| Tailwind | ❌ | Not used in the emails. |
| Mobile view | ⚠️ | The layout already fits a single column, so nothing overflows. But the heading stays 28px, the lead alert's detail table stays two columns (40% / 60%), and the button isn't full width. Long emails and URLs have no `word-break`. |
| Spacing | ⚠️ | The wordmark section has `padding: 8px 0 28px` and the body has `padding: 32px 0`. There is no padding inside a card, because the page itself is the dark surface (C15). |

## 7. Fonts, colours, spacing (reuse these exactly)

- Colours: page `#0c0a09`, card `#1c1917`, border `#292524`, text `#fafaf9`, muted `#a8a29e`.
- Sans: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` (already matches C13).
- Serif: `Georgia, 'Times New Roman', serif`. C13 adds `Times`.
- Heading: 28px / 36px, weight 600, letter-spacing −0.02em. Body: 15px / 24px, muted. Label: 11px / 16px, uppercase, 0.12em tracking, muted.
- Card: radius 16px, padding 24px, 1px border. Button: pill (`999px`), `#fafaf9` background, `#0c0a09` text, `12px 24px` padding, 14px weight 600.
- Meta: `color-scheme: dark` and `supported-color-schemes: dark`. C14 wants `dark light`.
- ⚠️ No `bgcolor` attributes yet. Backgrounds are inline CSS only, though `@react-email/body` copies the background onto its inner `<td>`.

## 8. Works / case-study data (for C9)

- ✅ Publish state: `constants/projects.ts` `PROJECT_STATUS`. Six are **published** (`dreamblend`, `flenzo`, `urban-guest`, `videolab`, `registration`, `music-streaming`) and two are in-progress (`acure-xpress`, `beyond-bell`). `isIndexable(slug)` = published **and** has a written case study.
- ✅ Categories: `PROJECTS[slug].category` holds `iOS App Development`, `AI Platform Development`, `Web Development`, `AI Automation`, `Website Development`, `Mobile App Development`. Each has a one-sentence `summary` that can be the "one line".
- ⚠️ **Titles are not stored locally.** They come from Cloudinary at runtime (`lib/works.ts` `getWorks()`). Fetching Cloudinary while sending an email adds latency and a new way for it to fail. See Decision D5.
- ❌ No "featured" flag on projects for the fallback. Proposal: use the first two published projects in `PROJECT_STATUS` order (Dreamblend, Flenzo), or add `featured: true` to two of them.
- Mapping proposal (project type → category):
  - Web Design & Development → `Web Development` / `Website Development`
  - App Design & Development → `iOS App` / `Mobile App`
  - AI Automation / Integration / Workflow → `AI Automation` / `AI Platform`
  - Others → fallback

## 9. Logo

- ✅ **The brand mark exists as a PNG**: `public/assets/logo3.png`, a white "F" on transparent, 256×256, 19 KB. The site footer and the OG image use it. `logo2.png` is the same mark on solid black (206×206), used in the navbar. `logo.png` (a neon variant, 726×608, 472 KB) and `logodark.png` (2048², 1.1 MB) are too heavy for email.
- ⚠️ The screenshot you attached (`…/TemporaryItems/…/Screenshot 2026-12-14 at 11.46.35 AM.png`) was **not readable**: macOS blocks access to that temp folder, and screenshot temp files disappear quickly. If it shows a different logo or a wordmark lockup, drag the file into `public/assets/` or the Desktop and tell me the path.
- ⚠️ **The white-on-transparent mark goes invisible** when Gmail or Outlook force a light background. Proposal for C12: generate `public/email/logo@2x.png`: the F mark on a rounded `#0c0a09` square, 2× (e.g. 88×88 shown at 44px), placed next to the "Flucks" serif wordmark as live text. The mark then survives forced colours, and the wordmark stays readable when images are blocked. I'd generate it with `sharp`, which Next.js already ships, so it isn't a new dependency. The script goes in `scripts/build-email-logo.mjs`.
- Absolute URL: `EMAIL_ASSET_BASE_URL` (default `https://flucks.in`) + `/email/logo@2x.png`. ⚠️ It only works **after a deploy**. Until then the image is a broken link in real sends, and the alt text shows instead.

---

## Decisions I need from you before "go"

**D1. Echoing the visitor's message (C7) vs. today's security fix.**
- Earlier today the final review found that the confirmation could be abused. It goes to *any* address typed into the form, so a spammer could use the message box to send their text, signed by flucks.in, to strangers. I removed all free text from the confirmation for that reason.
- C7 brings back the first 140 characters of the message (and project type), and C1 makes the sender `contact@flucks.in`, so abuse would land on your real address's reputation.
- Options:
  - **(a)** Show only values from fixed lists: project type and budget, checked against the form's options. Leave out the message and any "Others" free text. *(Recommended.)*
  - **(b)** Do C7 as written and rely on the honeypot, the timing check and the rate limit.
  - **(c)** Show the message only to the team. It's already in full in the lead alert.

**D2. Animation (your request; not in C1–C20).**
- Email animation only works in some clients. CSS `@keyframes` in a `<style>` block run in **Apple Mail (iOS/macOS)**, iOS Gmail with an Apple account, and Samsung Mail. **Gmail web/Android and Outlook strip them**, and those clients show the static design.
- Proposal: animations that only add to the design, inside `@media (prefers-reduced-motion: no-preference)`:
  - the card fades and rises in (400ms)
  - the logo mark gives one soft glow
  - the "What happens next" steps appear one after another
- Nothing depends on the animation, so clients without it show the finished state.
- Alternative: an **animated GIF** logo, which works in Gmail too; Outlook desktop shows the first frame. It costs a GIF file (~30–60 KB).
- Pick: CSS only / CSS + GIF logo / none.

**D3. Timeline field.** The form has no timeline field, and C19 says "no visible UI changes". Should I **(a)** skip timeline (the rows stay hidden when empty, as the rules say), or **(b)** add a "Timeline" select to the form (a visible change)?

**D4. When the lead alert fails.** Rule 7 says the visitor still sees success when only the team alert fails. Right now that case returns 500 so the visitor retries and the lead isn't lost silently. Should I **(a)** follow Rule 7 (show success, log the error loudly; a missed lead is only in the logs), or **(b)** keep the 500?

**D5. Project titles for C9.** Should I **(a)** add a `title` to each entry in `constants/projects.ts` (six strings; I'd copy them from Cloudinary), or **(b)** fetch Cloudinary while sending?

**D6. Rate limit.** Currently 5 per hour. C20 says "e.g. 5 per 10 minutes", which is *looser*. Keep 5/hour, or switch?

**D7. Founder data for C10.** The footer's LinkedIn link (`constants/footer.ts`) is a personal profile. Should I pre-fill `FOUNDER_LINKEDIN` in your local `.env` from it, or leave all founder values empty until you set them? Per Rule 5 the sign-off stays hidden until they're set either way.

**D8. Branch.** Rule 9 says `email/upgrade`. I'll branch from `version1` (which has today's Resend work, not pushed yet) unless you want a different base.
