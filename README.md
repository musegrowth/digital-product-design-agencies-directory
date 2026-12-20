# Digital Product Design Agencies

A curated directory of the top digital product design agencies, for founders, product
leaders, and marketing and design teams hiring a design partner. Modelled on
[digitalproductdesignagencies.com](https://digitalproductdesignagencies.com/) and built with the modern App
Router stack.

The agency list is intentionally empty for now (`src/lib/data/agencies.ts` and the
`agencies` arrays in `src/data/listicles.json`). Pages show "Ranking in progress" /
"Agencies are being added" states until the ranked list is added.

## Stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 15 (App Router, RSC, static prerendering)    |
| Language   | TypeScript, `strict` + `noUncheckedIndexedAccess`    |
| Styling    | Tailwind CSS v4 (CSS-first `@theme`, OKLCH tokens)   |
| Components | shadcn/ui patterns on Radix UI primitives            |
| Animation  | Framer Motion 12                                     |
| Icons      | Lucide React                                         |
| Theming    | next-themes (light / dark / system)                  |
| Fonts      | Inter (body) + Space Grotesk (display)               |

## Setup

The project is already scaffolded and installed. From scratch, the equivalent commands are:

```bash
# 1. Scaffold (note: npm rejects folder names with spaces/capitals,
#    so this repo was scaffolded manually — use a slug name if you re-run it)
npx create-next-app@latest agency-cluster \
  --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

cd agency-cluster

# 2. Runtime dependencies
npm i framer-motion lucide-react next-themes \
  class-variance-authority clsx tailwind-merge \
  @radix-ui/react-accordion @radix-ui/react-switch @radix-ui/react-slot \
  @radix-ui/react-dialog @radix-ui/react-avatar @radix-ui/react-tabs \
  @radix-ui/react-tooltip @radix-ui/react-label

# 3. (Optional) shadcn/ui CLI — this repo hand-rolls the same primitives
npx shadcn@latest init
npx shadcn@latest add button accordion switch input badge
```

## Commands

```bash
npm run dev        # dev server on http://localhost:3000
npm run build      # production build (static prerendering)
npm start          # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Routes

| Route                   | Purpose                                                     |
| ----------------------- | ----------------------------------------------------------- |
| `/`                     | Home: hero, bento features, specialisms, pricing, FAQ, CTA   |
| `/categories`           | All 24 UI/UX design specialisms, filterable by group         |
| `/categories/[slug]`    | Ranked specialism listing (one SSG page per specialism)      |
| `/agencies/[slug]`      | Verified agency profile (one SSG page per agency; none yet)  |
| `/top-lists`            | Editorial top-list index                                     |
| `/how-we-rank`          | Full ranking method + verification process                   |
| `/for-enterprises`      | Buyer overview and team workspace                            |
| `/for-enterprises/rewards` | Buyer rewards programme                                  |
| `/search`               | Client-side faceted agency search                            |
| `/submit-project`       | Project brief form with success and error states             |
| `/list-your-agency`     | Agency application funnel                                    |
| `/pricing`              | Plans with monthly/yearly toggle                             |
| `/contact`              | Contact form + channels                                      |
| `/privacy`, `/terms`    | Legal documents                                              |
| `/login`                | Auth screen (UI only)                                        |

`sitemap.xml` and `robots.txt` are generated from the data layer. `not-found.tsx`
and `error.tsx` cover missing pages and runtime errors.

## Structure

```
src/
├─ app/                      # routes, metadata, sitemap, robots
├─ components/
│  ├─ layout/                # navbar, footer, page-header
│  ├─ sections/              # home page sections (hero, features, pricing…)
│  ├─ ui/                    # shadcn-style primitives + Reveal/Stagger motion
│  ├─ agency-card.tsx        # AgencyCard / AgencyRow / AgencyAvatar
│  ├─ agency-search.tsx      # faceted search (client)
│  ├─ categories-browser.tsx # category filter (client)
│  ├─ project-brief-form.tsx # brief form (client)
│  └─ contact-form.tsx       # contact form (client)
└─ lib/
   ├─ data/                  # categories, agencies, testimonials, pricing, marketing, site
   └─ utils.ts               # cn(), slugify(), formatCompact()
```

## Design system

All colour, radius, shadow, and animation tokens live in `src/app/globals.css`:

- `:root` holds the light palette in OKLCH, `.dark` overrides it — every component
  reads semantic tokens (`bg-background`, `text-muted-foreground`, `border-border`),
  so dark mode needs no per-component work.
- `@theme inline` maps tokens to Tailwind utilities and registers keyframes
  (`marquee`, `accordion-down/up`, `float`, `pulse-glow`).
- Custom utilities: `text-gradient`, `grid-pattern`, `dot-pattern`, `mask-fade-x`,
  `mask-fade-b`, `no-scrollbar`, `surface-card`.
- `prefers-reduced-motion` disables animation globally.

Accent colour is a single token (`--accent`) — change it once to rebrand.

## Wiring it up

Both forms (`project-brief-form.tsx`, `contact-form.tsx`) simulate submission with a
timeout. Replace the simulated `await` in `onSubmit` with a `fetch` to a route
handler or your CRM, and throw on a failed response to show the error state. The
footer newsletter form (`layout/newsletter-form.tsx`) is also simulated. All content lives in `src/lib/data/*` — swap those files for a
CMS or database query and every page updates.
