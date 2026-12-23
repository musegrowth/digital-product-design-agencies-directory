import {
  BadgeCheck,
  ClipboardList,
  FileSearch,
  Layers3,
  Palette,
  RefreshCw,
  Scale,
  ShieldCheck,
  Smartphone,
  Cloud,
  Gem,
  Globe,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/*
 * Everything the How We Rank page says about the ranking method. The four
 * pillars match the `scores` fields in src/data/listicles.json one to one:
 * design_taste, process, results, team_depth.
 */

/** When the method page was last revised (YYYY-MM-DD). Shown on the page and used in the sitemap. */
export const methodologyUpdated = "2026-12-23";

/** Points each pillar carries out of 100. Equal weights, so the total is the average of the four scores. */
export const POINTS_PER_PILLAR = 25;

export type Pillar = {
  key: "design" | "process" | "results" | "team";
  name: string;
  icon: LucideIcon;
  question: string;
  summary: string;
  checks: string[];
  /** Where we look: short source names, shown as tags. */
  evidence: string[];
  excluded: string[];
};

export const pillars: Pillar[] = [
  {
    key: "design",
    name: "Design taste",
    icon: Palette,
    question: "Is the shipped work well crafted, and right for the people who use it?",
    summary:
      "We look at live products and finished case studies, not shots. Craft only scores when it serves the product’s users.",
    checks: [
      "Visual hierarchy, layout and typography",
      "Interaction and motion quality",
      "Consistency across screens and a working design system",
      "Accessibility basics: contrast, type size, focus states",
      "Range across products, platforms and industries",
    ],
    evidence: ["Live products", "App store listings", "Published case studies", "Awwwards", "Dribbble", "Behance"],
    excluded: [
      "Concept work and unsolicited redesigns",
      "Mockups for products that never shipped",
    ],
  },
  {
    key: "process",
    name: "Process",
    icon: Workflow,
    question: "Can the agency show how it got from the problem to the solution?",
    summary:
      "Good process is visible in the work. We score what case studies and references show, not what a process diagram promises.",
    checks: [
      "A clearly stated problem and constraints",
      "Named research methods and how many users took part",
      "Reasoning behind the main design decisions",
      "Testing and iteration before launch",
      "Developer handoff and build support",
    ],
    evidence: ["Case studies that show the process", "Published method pages", "Client reference calls"],
    excluded: [
      "Generic process diagrams with no project behind them",
      "Research the agency cannot name or describe",
    ],
  },
  {
    key: "results",
    name: "Results",
    icon: TrendingUp,
    question: "Is there independent proof that the work worked for clients?",
    summary:
      "The strongest signal is evidence someone other than the agency published. Third-party ratings and measured outcomes carry the most weight.",
    checks: [
      "Rating and review volume on Clutch and similar platforms",
      "Case studies with measured outcomes",
      "Named clients that can be confirmed",
      "Awards and press from independent publications",
      "Two client references confirmed by phone",
    ],
    evidence: ["Clutch", "Client references", "Named case studies", "Awards juries", "Independent press"],
    excluded: [
      "Logo walls with no case study behind them",
      "Anonymous testimonials",
      "Awards that are paid for or entered without a jury",
    ],
  },
  {
    key: "team",
    name: "Team depth",
    icon: Users,
    question: "Can the team staff a project well, from kickoff to launch?",
    summary:
      "We check that the people who pitch are the people who deliver, and that the team covers every discipline a project needs.",
    checks: [
      "Senior designers named, with their roles",
      "Disciplines in house: research, UX, UI, motion, front-end",
      "Team size confirmed against LinkedIn",
      "Years of continuous trading",
      "How much work is subcontracted",
    ],
    evidence: ["LinkedIn", "The agency’s team page", "Company registration", "Reference calls"],
    excluded: [
      "Headcount that LinkedIn does not support",
      "Freelancer networks presented as staff",
    ],
  },
];

/** From first look to published ranking. The section keeps the #verification anchor used in the footer. */
export const process: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Research",
    description:
      "An agency enters review when it applies or when our editors find it through public sources such as Clutch, LinkedIn and design award sites. Every candidate is researched by a person, never imported from a database.",
    icon: FileSearch,
  },
  {
    title: "Verify",
    description:
      "Company registration, named clients and case-study authorship are checked against primary sources. At least two client references are contacted directly.",
    icon: ShieldCheck,
  },
  {
    title: "Score",
    description:
      "Each pillar is scored out of 10 from yes or no checks and small tiers, so two editors looking at the same evidence reach the same number.",
    icon: ClipboardList,
  },
  {
    title: "Publish and recheck",
    description:
      "The agency is placed in each specialism it qualifies for. Scores are recalculated monthly, and every listing is re-verified every 90 days.",
    icon: RefreshCw,
  },
];

/** What each specialism adds to the same four pillars. Weights never change. */
export const specialisms: { name: string; icon: LucideIcon; focus: string }[] = [
  {
    name: "UI/UX and digital product design",
    icon: Layers3,
    focus: "Research depth, design systems and how cleanly work hands off to engineering.",
  },
  {
    name: "Mobile app design",
    icon: Smartphone,
    focus: "iOS and Android conventions, app store ratings of shipped apps, and onboarding flows.",
  },
  {
    name: "SaaS design",
    icon: Cloud,
    focus: "Activation and retention outcomes, dashboards, and complex account flows.",
  },
  {
    name: "Brand and identity design",
    icon: Gem,
    focus: "Identity systems used across product, web and marketing, not one-off logos.",
  },
  {
    name: "Website design",
    icon: Globe,
    focus: "Conversion results, site speed, and redesigns that kept search rankings intact.",
  },
];

/** What a total score means. Bands describe how strong the evidence is. */
export const scoreBands: { range: string; label: string; meaning: string }[] = [
  { range: "9.0 to 10", label: "Exceptional", meaning: "Strong, verified evidence on every pillar." },
  { range: "8.0 to 8.9", label: "Excellent", meaning: "Strong on most pillars, with no weak one." },
  { range: "7.0 to 7.9", label: "Strong", meaning: "Proven work, with gaps in one or two pillars." },
  { range: "6.0 to 6.9", label: "Solid", meaning: "Good work, but thinner evidence than the bands above it." },
  { range: "Below 6.0", label: "Not ranked", meaning: "Not enough verified evidence to publish yet." },
];

export const commitments: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Rankings are not for sale",
    description:
      "No agency can pay for a higher position, a place on a list or a badge. Listing is free, and there are no sponsored slots.",
    icon: Scale,
  },
  {
    title: "Same rubric for everyone",
    description:
      "Weights never change by agency, specialism or relationship. Every score can be traced back to the checks on this page.",
    icon: BadgeCheck,
  },
  {
    title: "Connections are disclosed",
    description:
      "If a ranked agency is connected to the people who run this directory, the connection is stated on its profile. It is scored on the same rubric with no adjustment.",
    icon: ShieldCheck,
  },
];

export const methodologyFaqs = [
  {
    question: "Can an agency pay to be listed or to rank higher?",
    answer:
      "No. Listing is free, there are no sponsored positions, and no check on this page can be unlocked by payment or a commercial relationship.",
  },
  {
    question: "Why are the four pillars weighted equally?",
    answer:
      "Each one answers a different question anyone hiring an agency needs answered, and a weak score on any of them is a real risk on a project. Equal weights also mean the total is simply the average of the four scores, which anyone can check.",
  },
  {
    question: "How does an agency get included?",
    answer:
      "Agencies can apply through the List your agency page, and our editors also research agencies from public sources. Either way, the agency passes the same verification before it is scored.",
  },
  {
    question: "An agency’s score looks wrong. What can I do?",
    answer:
      "Send us the evidence through the contact page. Agencies can ask for their own score breakdown, and corrections are applied within 48 hours of verification.",
  },
  {
    question: "Why is an agency I know not ranked?",
    answer:
      "Either it has not been reviewed yet, it scored below 6.0, or we could not verify enough of its evidence. You can suggest it through the contact page.",
  },
  {
    question: "Does a high score mean an agency is right for my project?",
    answer:
      "No. A score measures how strong an agency’s evidence is, not fit. Working style, price and availability vary from project to project and cannot be checked the same way for every agency, so we leave them out rather than guess.",
  },
  {
    question: "How often do rankings change?",
    answer:
      "Scores are recalculated monthly and listings are re-verified every 90 days, so positions can move between months when new evidence comes in. An agency that fails re-verification is flagged, then removed if the issue is not fixed within 30 days.",
  },
];
