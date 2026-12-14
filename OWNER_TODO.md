# What's left for you

Everything on the `seo/overhaul` branch builds, passes lint and type checks, and is ready to
deploy. These are the steps only you can do, in order. What changed is in `SEO_CHANGES.md`.

## 1. Deploy (today)

- [ ] Review the branch, then merge `seo/overhaul` into `main` so Vercel deploys it.
- [ ] Leave the Vercel domains as they are now: **flucks.in** is the production domain and
      **www.flucks.in** redirects to it with a 301. Don't switch them back.
- [ ] After the deploy, open https://flucks.in, https://flucks.in/sitemap.xml and
      https://flucks.in/services/web-app-development-dubai to check they load.
- [ ] Optional: set `NEXT_PUBLIC_SITE_URL=https://flucks.in` in Vercel's environment
      variables. The code already defaults to it, so this only documents it.
- [ ] Watch the first Vercel build. A local build once stalled for 15 minutes while generating
      pages (the next one took 11 seconds); if a Vercel build hangs, cancel and redeploy, and
      tell me so I can look at the Cloudinary request.

## 1b. Contact form emails (Resend), before the deploy

The contact form sends two emails through Resend, both **from contact@flucks.in**. Visitors
reply to that address, so it must be a real mailbox. Without these steps the form shows
"Something went wrong" in production, or replies go nowhere. Details: `EMAIL_CHANGES.md`.

- [ ] **Inbox for contact@flucks.in.** Make sure a real mailbox receives it (Google Workspace,
      Zoho, or forwarding with a service like ImprovMX), with its **MX records on the root
      domain `flucks.in`**. Send it a test email from another account to confirm.
- [ ] **Resend domain.** In Resend → Domains, add `flucks.in` and add the records it lists
      (SPF and DKIM, usually on a `send.` subdomain) at your DNS provider. Wait for Verified.
      Resend's records must not clash with the mailbox provider's root MX and SPF: a hostname
      may have only **one** SPF TXT record. If two services need SPF on the same host, merge
      them into one record, e.g. `v=spf1 include:_spf.google.com include:amazonses.com ~all`.
- [ ] **DMARC.** Add a TXT record on `_dmarc.flucks.in`:
      `v=DMARC1; p=none; rua=mailto:contact@flucks.in`. After a few weeks of clean reports,
      tighten it to `p=quarantine`.
- [ ] **Vercel → Settings → Environment Variables** (Production and Preview):
      | Variable | Value |
      |---|---|
      | `RESEND_API_KEY` | your Resend key (starts with `re_`), **required** |
      | `LEAD_NOTIFICATION_TO` | team inbox for lead alerts (default `contact@flucks.in`; the older `EMAIL_TO` still works) |
      | `EMAIL_FROM` | optional, default `Flucks <contact@flucks.in>` |
      | `EMAIL_REPLY_TO` | optional, default `contact@flucks.in` |
      | `NEXT_PUBLIC_BOOKING_URL` | your Cal.com / Calendly link. The "Book your intro call" button appears only when this is set |
      | `RESPONSE_TIME` | optional, default `1–2 business days` |
      | `FOUNDER_NAME`, `FOUNDER_TITLE`, `FOUNDER_LINKEDIN`, `FOUNDER_PHOTO_URL` | optional, default to the about page (Masum Ahmad Raza, Co-founder, footer LinkedIn, `/assets/team/masum.jpeg`) |
      | `COMPANY_CITY` | optional. When set, the footer shows "{city}, India" |
      | `EMAIL_ASSET_BASE_URL` | optional, default `https://flucks.in` (where the logo and photo load from) |
- [ ] Delete `EMAIL_USER` and `EMAIL_PASS` from Vercel; nothing reads them any more.
- [ ] **Logo.** `public/email/logo@2x.png` and `logo@2x.gif` are already built from the site's F
      mark (`npm run email:logo` rebuilds them). They load from flucks.in, so they appear in real
      emails only **after this branch is deployed**.
- [ ] **Test in real clients** after deploying: send yourself a test through the form, then
      check Gmail web, the Gmail app (iOS and Android), Apple Mail (iOS and macOS, where the
      animation plays), Outlook web, Outlook desktop (Windows) and Yahoo. Check that:
      - Reply on the confirmation goes to contact@flucks.in, and Reply on the lead alert goes to the lead.
      - The subjects, inbox preview text and plain-text part ("show original") look right.
      - Nothing is invisible when the client forces light mode.
- [ ] In `npm run email:dev`, open the **Linter, Compatibility and Spam** tabs for each email.
      Expected compatibility notes are listed at the end of `EMAIL_CHANGES.md`.

## 2. Google Search Console (the day you deploy)

- [ ] Add a **Domain** property for `flucks.in` (Search Console → Add property → Domain), and
      verify it with the DNS TXT record it gives you. A Domain property covers www, the apex,
      http and https together.
- [ ] Sitemaps → submit `https://flucks.in/sitemap.xml`. Remove any old sitemap entry that
      points at www.
- [ ] URL Inspection → **Request indexing** for these pages, a few each day (there's a daily
      limit):
  - https://flucks.in/
  - https://flucks.in/services
  - https://flucks.in/services/mvp-development
  - https://flucks.in/services/web-development
  - https://flucks.in/services/mobile-app-development
  - https://flucks.in/services/ai-automation
  - https://flucks.in/services/web-development-company-india
  - https://flucks.in/services/web-app-development-dubai
  - https://flucks.in/services/software-development-europe
  - https://flucks.in/services/hire-developers-india
  - https://flucks.in/mvp-development-cost
  - https://flucks.in/works
- [ ] In two to four weeks, check Pages → "Why pages aren't indexed" and Performance for the
      new pages.

## 3. Rich results (after the deploy)

- [ ] Run https://search.google.com/test/rich-results on:
  - https://flucks.in/ (FAQ, organization)
  - https://flucks.in/services/mvp-development (FAQ, service, breadcrumbs)
  - https://flucks.in/works/dreamblend (breadcrumbs)
- [ ] Locally you can run `npm run build && npm start`, then `npm run validate:jsonld`.

## 4. Review the drafted copy

Search the code for `TODO(owner-review)` to find each one. Nothing marked TODO appears on the
site itself.

- [ ] `constants/service-pages.ts`: the overview section on all 14 service pages. In
      particular:
  - **Software development for Europe & UK**: it promises GDPR-minded builds and that you'll
    sign a client's data processing agreement (DPA). Keep only what you'll commit to.
  - **Hire developers in India**: confirm you offer dedicated and part-time developers, that
    clients can meet developers before deciding, and that you cover absences.
- [ ] `constants/guides.ts`: the MVP cost guide and process pages.
- [ ] `constants/projects.ts`: confirm the Flenzo "Preview site" link (it uses the Cloudinary
      link, smart-routing-system.vercel.app), and add VideoLab's public URL if there is one.

## 5. Publish the blog

Six drafts are in `content/blog/`. Run `npm run dev` and open http://localhost:3000/blog to
read them with the site's design.

For each post you want to publish:

- [ ] Check every claim. The n8n vs Zapier vs Make post in particular: tool features and
      pricing change often.
- [ ] Set `draft: false` and `publishedAt` to the real date.

When the first post is published:

- [ ] Add `{ label: "Blog", href: "/blog" }` to "The Good" in `constants/footer.ts` (there's a
      comment where it goes). /blog and the published posts join the sitemap automatically.
- [ ] Request indexing for https://flucks.in/blog and the new post.

Publishing one post every week or two does more than publishing all six at once.

## 6. Fill in owner data

All in `content/owner-data.ts`. Each section appears on the site as soon as it has real
content, and stays hidden while empty. Only add what's true.

- [ ] **VideoLab quote**: the name and role of the person who gave it (shown as "Project Team,
      VideoLab" for now).
- [ ] **City and region** where Flucks is based. The contact section then says "City, India"
      and search engines get your location.
- [ ] **Team**: real people with a photo, name and role. The "Our Members" section on /about
      appears with the first person.
- [ ] **MVP price bands**: real starting prices and timelines. They appear on
      /mvp-development-cost.
- [ ] **Client logos** you have permission to show (shown on /works).
- [ ] **Awards**, real ones only (listed on /about).
- [ ] **Video testimonials**, if you record any.
- [ ] **Company profiles**: if Flucks gets its own LinkedIn or X page, put them in the footer
      links in `constants/footer.ts`; search engines read them from there.
- [ ] **Home page, Recent Events**: two rows (the eCommerce project and the MCP server) still
      use stand-in thumbnails from public design portfolios. Replace them with real screens in
      `components/ui/our-approach.tsx`, then remove the line about them from the Credits page
      (`constants/legal.ts`).

## 7. Ongoing

- When you change a page's content, bump its `updatedAt` date (service pages, projects, guides,
  blog posts) so the sitemap tells Google it changed.
- To add a case study, follow the four steps at the top of `PROJECTS` in
  `constants/projects.ts`.
- To add a service page, add it to `constants/service-index.ts` and
  `constants/service-pages.ts` (the build fails if the two don't match).
- Before deploying a bigger change, run `npm run lint`, `npm run build` and
  `npm run validate:jsonld`.
