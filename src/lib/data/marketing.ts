import {
  BadgeCheck,
  ClipboardCheck,
  FileSearch,
  Gauge,
  ScrollText,
  Send,
  Sparkles,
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

export type HiringGuideTopic = {
  id: string;
  title: string;
  body: string;
  /** Optional side-by-side comparison, e.g. UX vs UI responsibilities. */
  compare?: { label: string; summary: string; items: string[] }[];
  question: string;
  redFlag: string;
};

export const hiringGuide: HiringGuideTopic[] = [
  {
    id: "research",
    title: "User research is the foundation",
    body: "Research is what turns design decisions from opinions into evidence. Agencies that treat it as an optional add-on tend to redesign twice: once to launch, and again when real users struggle. A serious proposal names the research methods, how many users will take part, and what you receive at the end.",
    question:
      "Walk me through a recent research project: which methods you used, how many users you spoke to, and which design decision changed because of what you found.",
    redFlag:
      "Research appears as a single “discovery” line item, with no methods, participants or outputs listed.",
  },
  {
    id: "ux-vs-ui",
    title: "UX design and UI design are different jobs",
    body: "Many studios are strong at one and only adequate at the other. Polished screens can hide weak flows, and solid flows can ship with an inconsistent interface. Check that the team covers the half your product needs most.",
    compare: [
      {
        label: "UX design",
        summary: "How the product works",
        items: [
          "Information architecture",
          "User flows and interaction logic",
          "Error, empty and loading states",
          "Onboarding",
        ],
      },
      {
        label: "UI design",
        summary: "How the product looks",
        items: [
          "Visual hierarchy and layout",
          "Typography and colour",
          "Component library and design system",
          "Micro-interactions",
        ],
      },
    ],
    question:
      "Who on the team owns UX and who owns UI, and can I see the flows and wireframes behind one of the finished screens you showed me?",
    redFlag:
      "The portfolio shows only final screens, with no flows, wireframes or rejected options.",
  },
  {
    id: "case-studies",
    title: "Judge case studies, not screenshots",
    body: "A screenshot shows taste. A case study shows how the agency thinks. A useful one states the problem, the constraints, the agency’s exact role, the process, and what changed after launch, with numbers where the client allows it.",
    question:
      "For this case study, what exactly did your team do, what did the client’s team do, and what changed after launch?",
    redFlag:
      "Results with no baseline, such as “increased conversions”, or work the client’s in-house team mostly did.",
  },
  {
    id: "team",
    title: "Know who will actually do the work",
    body: "Senior designers often run the pitch while junior staff or freelancers deliver the project. That can work well, but only if you know before you sign. Ask for names, roles, seniority, and how much of each person’s week your project gets.",
    question:
      "Who will work on our project day to day, how much of their week is ours, and will any of the work be subcontracted?",
    redFlag:
      "The agency cannot name the delivery team until after the contract is signed.",
  },
  {
    id: "handoff",
    title: "Agree scope, handoff and ownership in writing",
    body: "Most disputes start with things nobody wrote down. The contract should list the deliverables (design files, prototypes, design system), the number of revision rounds, how developers are supported during build, and when ownership of the source files passes to you.",
    question:
      "What exactly do we receive at the end, who owns the source files, and how do you support our developers during build?",
    redFlag:
      "A fixed price with no defined deliverables or revision limits, or source files kept in the agency’s own account.",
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

