# Cal.com booking integration

Branch: `cal/booking` (from `email/upgrade`). Booking event: `masum-ahmad-raza-p1p8jm/intro`
("Project discovery call", 30 min), read from `NEXT_PUBLIC_CAL_LINK`.

## Changes

| # | Change | Files |
|---|--------|-------|
| 1 | **Dependency:** `@calcom/embed-react` 1.5.3 (asked for in the brief). | `package.json`, `package-lock.json` |
| 2 | **Booking settings:** `calLinkFrom()` reads `NEXT_PUBLIC_CAL_LINK` and accepts `user/event` or a full cal.com URL. It collapses doubled slashes. Anything else falls back to the default. Also adds `withPrefill()` (adds name/email/notes to cal.com links only), `modalConfig()` (month_view, dark, prefill) and namespace `intro`. | `lib/booking/cal.ts`, `lib/booking/cal.test.ts` |
| 3 | **Analytics:** the project had **no analytics installed**. `trackConversion()` sends to Google tag (`gtag`), GTM (`dataLayer`, only when there's no gtag, to avoid double counting) or Plausible, whichever is on the page. It always fires a `flucks:conversion` DOM event that a tool added later can listen for. It never throws. | `lib/analytics.ts`, `lib/analytics.test.ts` |
| 4 | **`<BookCallButton>`** (popup, namespace `intro`, month_view, dark theme) plus the `useBookCall()` hook. It accepts `className`, `children`, `prefill {name, email, notes}` and `source`. | `components/booking/book-call-button.tsx` |
| 5 | **Header (changed on request):** "Book a call" replaces the "Let's connect" button, in the same spot and styles: tinted `GlassButton` on desktop, `HoverBorderGradient` in the mobile menu. "Let's connect" is now a **"Connect"** nav link after Services, on desktop and mobile. It glides to the contact form like the old button did, including from other pages. It's a real `/#lets-connect` link, so open-in-new-tab and no-JS still work. `NavItems` gained an optional per-item `onClick`. | `components/site-header.tsx`, `components/ui/resizable-navbar.tsx` |
| 6 | **Contact section:** a "Prefer to talk? / Book a 30-min call ↗" item in the right column, styled like the Email and Location items. | `components/ui/lets-connect.tsx` |
| 7 | **Contact form success:** "Want to skip the wait? Pick a time now." plus a "Book a 30-min call" button prefilled with the submitted name, email and `notes="Ref {refId}"`. It stays visible after the "Sent" button resets and clears on the next submit. | `components/ui/lets-connect.tsx` |
| 7b | **Success screen (on request):** after sending, the form fades out and a success panel takes its place in the same card. It shows:<br>• a glass check ring whose tick draws in, with one soft pulse<br>• "Message sent · Thanks, {first name}. We've got your brief."<br>• the reply time and the address the confirmation went to<br>• the reference chip<br>• "Book a 30-min call" (prefilled) and "Send another" (brings the form back)<br>On desktop the card keeps its height, so nothing jumps. If the panel's top is off-screen, the page scrolls up to it. Focus moves to the panel, and screen readers announce it. Reduced motion gets a plain fade. The old small green line and the "Sent. Talk soon" button state are removed. | `components/ui/contact-success.tsx`, `components/ui/lets-connect.tsx` |
| 8 | **API returns the reference ID and reply time:** `responseTime` comes from `RESPONSE_TIME`, the same value the emails use. The rest of this row describes the reference ID: `{ success: true, refId }`, so the success state can prefill it. Bot "fake success" responses still return no ID. | `app/api/contact/route.ts`, `app/api/contact/route.test.ts` |
| 9 | **Bottom CTA on service pages:** a new `bookCall` prop on `ServicesCTA` adds "Prefer to talk first? Book a 30-min call" under "Start a Project". It's turned on for `/services` and `/services/[slug]`. Blog, process and MVP-cost pages are unchanged. | `components/services/ServicesCTA.tsx`, `app/services/page.tsx`, `app/services/[slug]/page.tsx` |
| 10 | **Conversion event:** listens for Cal's `bookingSuccessfulV2` and fires `booking_completed` (`cal_link`, `event_type_id`). Each click also fires `booking_opened` with its `source`. | `components/booking/book-call-button.tsx` |
| 11 | **Client confirmation email:** the booking button now always shows. It defaults to the Cal.com page, and `NEXT_PUBLIC_BOOKING_URL` still overrides it. The link is prefilled with the client's name, email and `Ref {refId}`. | `lib/email/config.ts`, `lib/email/config.test.ts`, `emails/contact-confirmation.tsx`, `emails/emails.test.tsx`, `emails/components/sample-data.ts` |
| 12 | **Env:** `NEXT_PUBLIC_CAL_LINK` documented in `.env.example`. In `.env`, fixed `masum-ahmad-raza-p1p8jm//intro` (double slash) to `masum-ahmad-raza-p1p8jm/intro`. | `.env.example`, `.env` (not committed) |

## Decisions that differ from the brief

- **No inline `<Cal>` calendar in the contact section; it uses the popup instead.** The right column is about 420px wide and sticky. An inline month view needs about 700px and would stretch the column, which breaks the existing layout on every screen size. The brief allowed falling back to the button. If you want an inline calendar later, it could go in its own full-width row under the form.
- **Listens for `bookingSuccessfulV2`, not `bookingSuccessful`.** Cal marks `bookingSuccessful` as deprecated in its own types. Listening to both would count each booking twice.
- **Lazy loading:** nothing from Cal loads until someone hovers, focuses or clicks a booking button. The React package itself is about 2 KB and is imported dynamically. If Cal's script is blocked or offline, the next click opens the booking page in a new tab instead.

## Verification

- `npm test`: 139 passed.
- `tsc`: OK.
- Lint: 0 errors (the same 27 existing warnings).
- `npm run build`: OK.
- Checked in headless Chrome against `next start`:
  - The popup opens with the real calendar at 1440×900 and 390×844.
  - The success-state prefill reached Cal: `name=Ada+Lovelace&email=ada%40example.com&notes=Ref+FLK-…`. The contact API was mocked, so no email was sent.
  - The services CTA shows the link.
  - The Cal script was not on the page before a click.
  - Layout shift was 0.0000 on desktop and mobile.
- **Not done:** Lighthouse. It isn't installed, and I didn't add it. Since Cal loads nothing until someone interacts with a button, the score shouldn't change. Run it in Chrome DevTools to confirm.
- **Not done:** a real test booking, and checking that `booking_completed` fires. That needs an actual booking on your calendar.
