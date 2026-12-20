import {
  BadgeCheck,
  ClipboardCheck,
  Eye,
  FileSearch,
  Gauge,
  ScrollText,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  detail: string[];
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Define your project",
    description:
      "Start from a design specialism, or submit a short brief with your scope, budget, and timeline.",
    icon: FileSearch,
    detail: ["UI, UX, product, web, and mobile", "Budget and team-size filters", "Platform and industry depth"],
  },
  {
    number: "02",
    title: "Compare design agencies",
    description:
      "Review profiles side by side: portfolio, services, industries served, minimum project value, and verification notes.",
    icon: ClipboardCheck,
    detail: ["Verified case studies", "Published ranking rationale", "Real minimum project values"],
  },
  {
    number: "03",
    title: "Shortlist and hire",
    description:
      "Save a shortlist, share it with your team, and send your brief to the agencies you approve.",
    icon: Send,
    detail: ["Private team shortlists", "One brief, many agencies", "Response tracking"],
  },
];

export type TrustPillar = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const trustPillars: TrustPillar[] = [
  {
    title: "Human-Curated",
    description:
      "An editor reviews every agency's portfolio and case studies. No automated scraping. No pay-to-play.",
    icon: Users,
  },
  {
    title: "Verified Listings",
    description:
      "Each agency's website, LinkedIn, Clutch, and Dribbble or Behance presence is checked before it is ranked.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Ranking",
    description:
      "Our method is public. You can see why any agency holds its position, at any time.",
    icon: Eye,
  },
];

export type RankingFactor = {
  name: string;
  weight: number;
  description: string;
  icon: LucideIcon;
};

export const rankingFactors: RankingFactor[] = [
  {
    name: "Portfolio quality",
    weight: 30,
    description:
      "Depth of published case studies: the problem, the research, the design decisions, and visual and interaction craft.",
    icon: Sparkles,
  },
  {
    name: "Client evidence",
    weight: 25,
    description:
      "Named clients, reviews, and outcomes cross-checked for recency and authenticity.",
    icon: ScrollText,
  },
  {
    name: "Design process",
    weight: 20,
    description:
      "Research practice, accessibility standards, design system maturity, and how cleanly work hands off to engineering.",
    icon: Workflow,
  },
  {
    name: "Specialisation",
    weight: 15,
    description:
      "Share of work and delivery history concentrated in the specialism being ranked.",
    icon: BadgeCheck,
  },
  {
    name: "Responsiveness",
    weight: 10,
    description:
      "Measured reply rate and time to first response on briefs sent through the directory.",
    icon: Gauge,
  },
];

export const faqs = [
  {
    question: "Is Digital Product Design Agencies free for companies hiring a design agency?",
    answer:
      "Yes. Browsing rankings, comparing agencies, building shortlists, and submitting a project brief are free for buyers. We never charge for access to rankings or verification notes.",
  },
  {
    question: "How do design agencies get listed?",
    answer:
      "Agencies apply through our submission form and join a manual review queue. An editor checks the website, company registration, LinkedIn presence, portfolio case studies, and at least two independent client references before the agency is ranked.",
  },
  {
    question: "Can an agency pay to rank higher?",
    answer:
      "No. Position in every ranking comes only from our published scoring model. Paid plans add profile depth, analytics, and lead routing. They never change ranking position, and every commercial relationship is marked on the profile.",
  },
  {
    question: "How do you judge design quality?",
    answer:
      "Editors read each agency's case studies against the same criteria: a clearly stated problem, evidence of research, the reasoning behind design decisions, craft in the final UI, and a measured outcome. Visual polish alone does not earn a high score.",
  },
  {
    question: "How often are the rankings updated?",
    answer:
      "Listings are re-verified on a rolling 90-day cycle, and rankings are recalculated monthly. An agency that fails re-verification is flagged, then removed if the issue is not fixed within 30 days.",
  },
  {
    question: "What should I prepare before contacting a design agency?",
    answer:
      "A short brief helps most: what you are designing, who it is for, what exists today, your budget range, and your deadline. Our project form asks for exactly these, so agencies can reply with a realistic proposal.",
  },
  {
    question: "How is this different from Clutch, Dribbble, or Behance?",
    answer:
      "Review directories rank largely on review volume and sponsorship, and showcase sites rank on visual appeal. We rank on verified client evidence and the design process behind the work, we do not sell position, and an editor reviews every agency before it is ranked.",
  },
];

export const clientLogos = [
  "Meridian",
  "Northsound",
  "Cavendish",
  "Halcyon",
  "Portside",
  "Stanton Group",
  "Arcus Health",
  "Ferrous",
  "Bluecourt",
  "Kestrel",
  "Norvik",
  "Tidewater",
] as const;

