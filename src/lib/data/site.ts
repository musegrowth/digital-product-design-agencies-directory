import { categories, categoryGroups } from "@/lib/data/categories";
import { rankingFactors } from "@/lib/data/marketing";

export const siteConfig = {
  name: "Digital Product Design Agencies",
  tagline: "Find the Top Digital Product Design Agencies",
  description:
    "The curated directory of digital product design agencies. Compare product, web, and mobile design partners on portfolio quality, verified client evidence, and a public ranking method.",
  url: "https://digitalproductdesignagencies.com",
  email: "contact@digitalproductdesignagencies.com",
  ogImage: "/opengraph-image",
  links: {
    twitter: "https://twitter.com/digitalproductdesignagencies",
    linkedin: "https://linkedin.com/company/digitalproductdesignagencies",
    github: "https://github.com/digitalproductdesignagencies",
    youtube: "https://youtube.com/@digitalproductdesignagencies",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  href?: string;
  items?: NavItem[];
};

export const mainNav: NavGroup[] = [
  { label: "Categories", href: "/categories" },
  { label: "Agencies", href: "/agencies" },
  { label: "How We Rank", href: "/how-we-rank" },
];

export const stats = [
  { value: String(categories.length), label: "Design Specialisms", hint: `Across ${categoryGroups.length} groups` },
  { value: String(rankingFactors.length), label: "Scored Ranking Factors", hint: "Published in full" },
  { value: "100%", label: "Human-Curated Listings", hint: "No pay-to-play", highlight: true },
] as const;

export const footerNav: { title: string; links: NavItem[] }[] = [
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
      { label: "Search Agencies", href: "/search" },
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
