export const siteConfig = {
  name: "Digital Product Design Agencies",
  tagline: "Find the Top Digital Product Design Agencies",
  description:
    "The curated directory of digital product design agencies. Compare product, web, and mobile design partners on portfolio quality, verified client evidence, and a public ranking method.",
  url: "https://www.digitalproductdesignagencies.com",
  email: "contact@digitalproductdesignagencies.com",
} as const;

/** The year shown in ranking headings ("Top … agencies in 2027"). Change it here once a year. */
export const rankingYear = 2027;

/**
 * When each legal page was last revised (YYYY-MM-DD). Shown on the page and
 * used in the sitemap, so change it here whenever the text changes.
 */
export const legalUpdated = {
  privacy: "2026-12-23",
  terms: "2026-12-23",
} as const;

/** "2026-08-01" → "1 August 2026". */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Categories", href: "/categories" },
  { label: "Agencies", href: "/agencies" },
  { label: "How We Rank", href: "/how-we-rank" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Popular Categories",
    links: [
      { label: "UI/UX Design", href: "/categories/ui-ux-design" },
      { label: "Digital Product Design", href: "/categories/digital-product-design" },
      { label: "Mobile App UI/UX Design", href: "/categories/mobile-app-ui-ux-design" },
      { label: "SaaS UI/UX Design", href: "/categories/saas-ui-ux-design" },
      { label: "Brand Design", href: "/categories/brand-design" },
      { label: "Website Design", href: "/categories/website-design" },
    ],
  },
  {
    title: "Browse",
    links: [
      { label: "Categories", href: "/categories" },
      { label: "All Agencies", href: "/agencies" },
    ],
  },
  {
    title: "For Agencies",
    links: [
      { label: "How to Get Listed", href: "/list-your-agency" },
      { label: "Verification Process", href: "/how-we-rank#verification" },
      { label: "Submit a Correction", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How We Rank", href: "/how-we-rank" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export const trustSignals = [
  "No pay-to-play",
  "Human-curated",
  "Verified credentials",
] as const;
