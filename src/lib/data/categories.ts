import {
  AppWindow,
  Building2,
  Clapperboard,
  Cloud,
  Compass,
  Gem,
  Globe,
  Layers3,
  Palette,
  Presentation,
  RefreshCw,
  Rocket,
  Shapes,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type CategoryGroup = "UI/UX Design" | "Identity Design" | "Web Design";

export type Category = {
  slug: string;
  name: string;
  group: CategoryGroup;
  icon: LucideIcon;
  description: string;
  /**
   * Number of ranked agencies in this category. Keep it in step with the
   * `agencies` array in `src/data/listicles.json`. `0` renders the category
   * as "Ranking in progress" instead of a count.
   */
  agencies: number;
  popular?: boolean;
};

export const categories: Category[] = [
  /* ------------------------------ UI/UX Design ---------------------------- */
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    group: "UI/UX Design",
    icon: Palette,
    description:
      "End-to-end interface and experience design, from research and user flows to high-fidelity UI and developer handoff.",
    agencies: 10,
    popular: true,
  },
  {
    slug: "ux-strategy-consulting",
    name: "UX Strategy Consulting",
    group: "UI/UX Design",
    icon: Compass,
    description:
      "Product discovery, UX audits, and roadmaps that decide what to design and why before a single screen is drawn.",
    agencies: 0,
  },
  {
    slug: "digital-product-design",
    name: "Digital Product Design",
    group: "UI/UX Design",
    icon: Layers3,
    description:
      "Design partners who own discovery, interaction design, and shipped UI for web and software products.",
    agencies: 0,
    popular: true,
  },
  {
    slug: "mobile-app-ui-ux-design",
    name: "Mobile App UI/UX Design",
    group: "UI/UX Design",
    icon: Smartphone,
    description:
      "iOS and Android app design that follows platform conventions, from onboarding to everyday flows.",
    agencies: 0,
    popular: true,
  },
  {
    slug: "saas-ui-ux-design",
    name: "SaaS UI/UX Design",
    group: "UI/UX Design",
    icon: Cloud,
    description:
      "Onboarding, dashboards, and account flows for subscription software, designed to activate and retain users.",
    agencies: 0,
    popular: true,
  },

  /* ---------------------------- Identity Design --------------------------- */
  {
    slug: "brand-design",
    name: "Brand Design",
    group: "Identity Design",
    icon: Gem,
    description:
      "Brand strategy, logos, and visual identity systems that stay consistent across product, web, and marketing.",
    agencies: 0,
    popular: true,
  },
  {
    slug: "creative-graphics-design",
    name: "Creative Graphics Design",
    group: "Identity Design",
    icon: Shapes,
    description:
      "Illustration, iconography, and marketing graphics that carry a brand across campaigns and channels.",
    agencies: 0,
  },
  {
    slug: "motion-graphics-design",
    name: "Motion Graphics Design",
    group: "Identity Design",
    icon: Clapperboard,
    description:
      "Animated brand assets, product explainers, and UI motion that make interfaces and stories easier to follow.",
    agencies: 0,
  },
  {
    slug: "pitch-deck-design",
    name: "Pitch Deck Design",
    group: "Identity Design",
    icon: Presentation,
    description:
      "Investor and sales decks that structure the story and present the numbers clearly.",
    agencies: 0,
  },

  /* ------------------------------ Web Design ------------------------------ */
  {
    slug: "website-design",
    name: "Website Design",
    group: "Web Design",
    icon: Globe,
    description:
      "Marketing and company websites with clear messaging, strong visual design, and clean build handoff.",
    agencies: 0,
    popular: true,
  },
  {
    slug: "website-redesign",
    name: "Website Redesign",
    group: "Web Design",
    icon: RefreshCw,
    description:
      "Redesigns that modernise an existing site while protecting search rankings, content, and conversions.",
    agencies: 0,
  },
  {
    slug: "b2b-website-design",
    name: "B2B Website Design",
    group: "Web Design",
    icon: Building2,
    description:
      "Websites for B2B companies that explain complex offers and turn visits into qualified demo requests.",
    agencies: 0,
  },
  {
    slug: "landing-page-design",
    name: "Landing Page Design",
    group: "Web Design",
    icon: Rocket,
    description:
      "Single-goal pages for launches and campaigns, designed and tested to convert paid and organic traffic.",
    agencies: 0,
  },
  {
    slug: "saas-website-design",
    name: "SaaS Website Design",
    group: "Web Design",
    icon: AppWindow,
    description:
      "Marketing sites for software companies: product storytelling, pricing pages, and sign-up journeys.",
    agencies: 0,
  },
];

export const categoryGroups: CategoryGroup[] = [
  "UI/UX Design",
  "Identity Design",
  "Web Design",
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export const popularCategories = categories.filter((category) => category.popular);
