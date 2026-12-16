# TISH — buildbymutinda.co.ke

Personal brand and business website for **TISH (Daniel Mutinda)** — software engineer, product builder, technology consultant and educator.

## Features

- Premium responsive homepage with hero, capabilities, featured projects, 16 professional services, industries, process, testimonials/references, about, TISH Academy, blog, FAQ and lead inquiry form
- Service landing pages at `/services/[slug]`
- Project case studies at `/projects/[slug]`
- TISH Academy page at `/academy`
- Blog and educational resources at `/blog` and `/blog/[slug]`
- Lead inquiry, consultation, quote and academy registration capture with consent
- Newsletter subscription
- SEO metadata, Open Graph image, JSON-LD structured data, sitemap and robots.txt
- Optional GA4 conversion tracking for WhatsApp clicks, inquiries, consultations and student registration interest
- Downloadable company profile at `/tish-company-profile.pdf`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npm run typecheck
npm run build
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure as needed.

- `NEXT_PUBLIC_SITE_URL` — production site URL used in canonical URLs, sitemap and structured data (use `https://www.buildbymutinda.co.ke`)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — optional GA4 measurement ID for conversion tracking
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — optional Google Search Console verification token
- Lead capture: configure either `LEAD_WEBHOOK_URL` (with optional `LEAD_WEBHOOK_SECRET`) or Notion via `NOTION_API_KEY` + `NOTION_LEADS_DATA_SOURCE_ID`
- Academy lead capture: set `ACADEMY_LEAD_WEBHOOK_URL` (or reuse `LEAD_WEBHOOK_URL`) or Notion via `NOTION_API_KEY` + `NOTION_ACADEMY_LEADS_DATA_SOURCE_ID`. If unconfigured, the academy form falls back to WhatsApp.
- TISH Academy content lives in `src/data/academy.ts`, `src/data/academy-resources.ts` and `src/data/academy-tools.ts` so pathways, roadmaps, resources, quizzes, projects and admissions information can be expanded without redesigning pages.
- Newsletter capture: configure `NEWSLETTER_WEBHOOK_URL` or Notion via `NOTION_API_KEY` + `NOTION_NEWSLETTER_DATA_SOURCE_ID`

When lead/newsletter capture is not configured, form submission falls back to WhatsApp/email so visitors can still reach TISH. Never commit `.env.local` or secrets.

### Notion lead data source properties

`Name` (title), `Email` (email), `Phone` (phone_number), `Company` (rich_text), `Service` (rich_text), `Intent` (rich_text), `Budget` (rich_text), `Timeline` (rich_text), `Message` (rich_text), `Consent` (checkbox), `Source` (rich_text), `Submitted` (date).

### Notion newsletter data source properties

`Email` (title), `Source` (rich_text), `Subscribed` (date).

## Deployment

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Deploy on Vercel or any Node.js host, set the environment variables above, and verify the domain in Google Search Console.
