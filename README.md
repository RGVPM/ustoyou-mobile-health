# Us To You Mobile Health

Marketing website for **Us To You Mobile Health** — a board-certified mobile
medical practice serving San Antonio, TX and greater Bexar County. Built to rank
in classic search, AI answer engines (AEO), and generative engines (GEO), and
engineered to convert: every page drives to **Book Appointment** or **Call**.

> Built by The RGV Performance Marketing Team.

## Tech stack

- **Next.js 16** (App Router, React Server Components) + **TypeScript**
- **Tailwind CSS v4** (tokens in `src/app/globals.css` via `@theme`)
- **Framer Motion** (tasteful, `prefers-reduced-motion`-aware)
- **Radix UI** primitives (accordion, dialog) · **lucide-react** icons
- **next/font** (Bricolage Grotesque + Inter, self-hosted) · **next/og** for OG images
- Native App Router **metadata routes** for `sitemap.xml` / `robots.txt`
- Deploy: **GitHub → Netlify** (`netlify.toml` included; Vercel-compatible)

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (clean TypeScript, static export of all routes)
npm run lint
```

## Project structure

```
src/
  app/                     # routes (App Router)
    page.tsx               # home (13 sections)
    services/              # hub + /services/[slug] (6 services)
    areas/                 # hub + /areas/[slug] (10 neighborhoods)
    pricing/ faqs/ about/ contact/
    privacy-policy/ terms/
    sitemap.ts robots.ts opengraph-image.tsx layout.tsx globals.css
  components/              # design system + page components
  data/                    # typed content: site, services, areas, faqs, testimonials
  lib/                     # jsonld @graph builders, cn() util
public/                    # llms.txt, llms-full.txt (GEO)
```

All editable business content lives in **`src/data/`**. Change a price, FAQ,
service, or area there and it propagates to the page, metadata, and JSON-LD.

## SEO / AEO / GEO

- Per-page `<title>`/meta, canonicals, OG + Twitter cards, branded OG image
- JSON-LD `@graph` on every page: `MedicalBusiness`, `Service`/`MedicalProcedure`,
  `FAQPage`, `BreadcrumbList`, `WebSite` + `SearchAction`, `AggregateRating`/`Review`
- One `<h1>` per page, semantic `<article>`/`<section>`/`<dl>`/`<table>`
- FAQ blocks with extractable 40–60 word answers
- `robots.txt` explicitly welcomes AI crawlers; `public/llms.txt` + `llms-full.txt`

> **Note on sitemap:** this build uses Next 16's native `sitemap.ts` / `robots.ts`
> metadata routes instead of `next-sitemap`. They need no postbuild hook, are
> generated at build time, and work on Netlify out of the box.

## Deploy to Netlify

1. Push to GitHub.
2. In Netlify, "Add new site → Import from Git" and pick the repo.
3. Netlify auto-detects Next.js and installs `@netlify/plugin-nextjs`
   (build command `npm run build`, Node 20 — both set in `netlify.toml`).
4. Set the production domain and any env vars (see `.env.example`).

---

## 🚀 Go-live checklist (client must confirm before launch)

The site ships with clearly-marked `TODO:` placeholders. Anything unconfirmed is
**pruned from JSON-LD** (so we never publish unverified data) but still renders
visibly on the page so it's obvious what to fill in. Update these in `src/data/`.

### Business facts — `src/data/site.ts`
- [ ] **Production domain** (`SITE_URL`) — confirm `ustoyoumobilehealth.com`
- [ ] **Contact email** (`NAP.email`)
- [ ] **Mailing ZIP** (`NAP.postalCode`) — only if the client wants one published
- [ ] **Geo centroid** (lat/long) — confirm service-area centroid for schema
- [ ] **Headline stats** (`STATS`) — confirm patients served, physicals, sick visits, satisfaction %

### Pricing — `src/data/services.ts`
- [ ] Replace every `TODO: confirm … price` with real flat pricing (sick visit, IV blends, GLP-1 program, sclerotherapy, physicals, pediatric/family)
- [ ] Confirm what each program **includes** (esp. monthly GLP-1/GIP)
- [ ] Confirm **insurance / self-pay** policy (referenced in pricing FAQ)
- [ ] Confirm **FSA/HSA** eligibility per service

### Provider & social proof
- [ ] **Provider headshot + full bio** (`src/app/about/page.tsx`)
- [ ] **Real review aggregate** from Google/Facebook (`src/data/testimonials.ts` → `AGGREGATE_RATING`); confirm the two quotes are approved for use
- [ ] Add the **Google Business Profile** link to `SOCIAL_LINKS` once available

### Lead magnet & forms — `src/components/LeadMagnetCapture.tsx`
- [ ] Wire the email-capture `onSubmit` to the client's email/CRM (Netlify Forms, GHL webhook, or Aesthetic Record)
- [ ] Provide the actual **"House Call vs. ER" guide** PDF / delivery link
- [ ] Confirm the **booking widget URL** (Aesthetic Record) is live and embeds correctly on `/contact`

### Analytics & pixels (not yet wired) — see `.env.example`
- [ ] Provide **GA4** measurement ID and wire it in (`NEXT_PUBLIC_GA4_ID`)
- [ ] Provide **Meta Pixel** ID and wire it in (`NEXT_PUBLIC_META_PIXEL_ID`)
- [ ] Update the privacy policy to list the tools actually in use

### Legal — `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`
- [ ] Have the client's **attorney review/finalize** privacy + terms (template copy)
- [ ] Add / link the **HIPAA Notice of Privacy Practices**
- [ ] Specify **governing law/jurisdiction** in terms

### Media
- [ ] Add real photography (provider, in-home visits) via `next/image` where placeholders/CSS visuals currently stand
- [ ] Replace `src/app/favicon.ico` with a branded favicon + add app icons if desired

### Pre-launch QA
- [ ] Run Lighthouse (target: LCP < 2.0s, CLS ~0, INP < 200ms, >90 SEO/Best-Practices/A11y)
- [ ] Validate JSON-LD in Google's Rich Results Test
- [ ] Submit `sitemap.xml` in Google Search Console; verify GBP NAP matches the site exactly
- [ ] Test the booking flow end-to-end on mobile and desktop
