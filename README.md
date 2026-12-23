# Digital Product Design Agencies

A curated directory of digital product design agencies, for teams hiring a design partner.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
npm run typecheck
```

## Stack

Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Radix UI, Framer Motion, Lucide icons.
Fonts: Inter (body), Inter Tight (headings and buttons), Instrument Serif (italic accent).

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home |
| `/categories`, `/categories/services` | Category groups, and every service |
| `/categories/[slug]` | One service: its ranking, or "Ranking in progress" |
| `/agencies` | Every agency, with search and filters (`?q=` pre-fills the search) |
| `/agencies/[slug]` | One agency's profile |
| `/how-we-rank` | Ranking method |
| `/submit-project` | Project brief form |
| `/list-your-agency` | How agencies get listed |
| `/contact` | Contact form |
| `/privacy`, `/terms` | Legal pages |

Old addresses redirect; the list is in `next.config.ts`.

## Editing content

- **Agencies and rankings:** `src/data/listicles.json`. Every field is explained in
  `src/data/README.md`. Logos go in `public/logos/`.
- **Services:** `src/lib/data/categories.ts`. Keep each `agencies` count in step with the JSON.
- **Home page steps, hiring guide, FAQs, ranking factors:** `src/lib/data/marketing.ts`.
- **Site name, email, menu and footer links:** `src/lib/data/site.ts`.
- **Colours, type scale, shadows:** `src/app/globals.css`.

## Forms

The contact, project and newsletter forms post to `src/app/api/enquiry/route.ts`, which emails
each submission through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and fill
it in, and add the same values in your hosting settings.

Until that is done, or if sending fails, visitors see an error with a button that opens the
finished message in their own email app.
