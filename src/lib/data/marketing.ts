import { rankingYear } from "@/lib/data/site";
import { ClipboardCheck, FileSearch, Send, type LucideIcon } from "lucide-react";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  detail: string[];
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Pick a specialism",
    description:
      "Open the ranking that matches your project, such as UI/UX, SaaS or website design.",
    icon: FileSearch,
    detail: ["14 design specialisms", "Filters for team size and location"],
  },
  {
    number: "02",
    title: "Compare the scores",
    description:
      "Each agency has a score for design taste, process, results and team depth, plus its Clutch rating and minimum project size.",
    icon: ClipboardCheck,
    detail: ["Scores out of 10 per pillar", "Pricing taken from Clutch and agency sites"],
  },
  {
    number: "03",
    title: "Contact agencies directly",
    description:
      "Reach out to the two or three that fit best. We take no fee from you or from the agencies.",
    icon: Send,
    detail: ["No sign-up needed", "No referral fees"],
  },
];

type HiringGuideTopic = {
  id: string;
  title: string;
  body: string;
  /** Optional side-by-side comparison, e.g. UX vs UI responsibilities. */
  compare?: { label: string; summary: string; items: string[] }[];
  question: string;
};

export const hiringGuide: HiringGuideTopic[] = [
  {
    id: "research",
    title: "User research is the foundation",
    body: "Research is what turns design decisions from opinions into evidence. Agencies that treat it as an optional add-on tend to redesign twice: once to launch, and again when real users struggle. A serious proposal names the research methods, how many users will take part, and what you receive at the end.",
    question:
      "Walk me through a recent research project: which methods you used, how many users you spoke to, and which design decision changed because of what you found.",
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
  },
  {
    id: "case-studies",
    title: "Judge case studies, not screenshots",
    body: "A screenshot shows taste. A case study shows how the agency thinks. A useful one states the problem, the constraints, the agency’s exact role, the process, and what changed after launch, with numbers where the client allows it.",
    question:
      "For this case study, what exactly did your team do, what did the client’s team do, and what changed after launch?",
  },
  {
    id: "team",
    title: "Know who will actually do the work",
    body: "Senior designers often run the pitch while junior staff or freelancers deliver the project. That can work well, but only if you know before you sign. Ask for names, roles, seniority, and how much of each person’s week your project gets.",
    question:
      "Who will work on our project day to day, how much of their week is ours, and will any of the work be subcontracted?",
  },
  {
    id: "handoff",
    title: "Agree scope, handoff and ownership in writing",
    body: "Most disputes start with things nobody wrote down. The contract should list the deliverables (design files, prototypes, design system), the number of revision rounds, how developers are supported during build, and when ownership of the source files passes to you.",
    question:
      "What exactly do we receive at the end, who owns the source files, and how do you support our developers during build?",
  },
];

/** Home page FAQs. The home page puts a "top agencies" answer, built from the live ranking, first. */
export const faqs = [
  {
    question: "What does a digital product design agency do?",
    answer:
      "It designs software products such as web apps, mobile apps, SaaS dashboards and internal tools. A typical engagement starts with discovery: stakeholder interviews, user research and an audit of what exists. Then comes UX (user flows, wireframes and prototypes tested with real users), followed by UI and a design system your engineers can reuse. Most agencies stay on during build to answer design questions, and some, such as Halo Lab and Phenomenon Studio, build the front end themselves.",
  },
  {
    question: `How do you rank digital product design agencies in ${rankingYear}?`,
    answer:
      "Each agency gets a score out of 10 on four equally weighted pillars. Design taste looks at live products and juried awards such as Awwwards and the Webbys. Process looks at whether case studies show the problem, the research and the reasoning. Results weighs Clutch ratings, review volume and measured outcomes. Team depth checks headcount against LinkedIn, years in business and which disciplines are in house. A total of 8.0 or more means strong evidence on most pillars; below 6.0, an agency is not published. Logo walls, paid awards and anonymous testimonials earn nothing.",
  },
  {
    question: "How much does a digital product design agency cost?",
    answer:
      "Location drives most of the difference. Among the agencies we rank, Clutch lists hourly rates from $25 to $49 for Halo Lab and Eleken, $50 to $99 for Musemind and Phenomenon Studio, and $150 to $199 for Clay, Ramotion and ustwo. Minimum projects run from $10,000 to $50,000. Pricing models vary too: most quote a fixed price per project, several also offer a dedicated team billed monthly, and Eleken sells design as a subscription starting at $4,599 a month. A focused redesign of one product usually costs far less than a new product built from discovery onwards.",
  },
  {
    question: "How do I choose the right digital product design agency?",
    answer:
      "Shortlist three agencies that have shipped products like yours, on the same platform and ideally in your industry. Then read two of each agency's case studies and look for a stated problem, named research methods and a measured result; a gallery of polished screens tells you about taste, not process. Check Clutch for review volume as well as rating, since 4.9 from 100 reviews says more than 5.0 from 5. On the first call, ask who will do the work day to day and how much of their week your project gets.",
  },
  {
    question: "What is the difference between a digital product design agency and a UI/UX agency?",
    answer:
      "A UI/UX agency is hired to design the screens and flows of a product that is already defined. A digital product design agency is usually brought in earlier, to help decide what to build: it runs discovery and research, sets the product strategy, designs the UX and UI, builds the design system and often codes the front end. If you already have a product team and a roadmap, a UI/UX specialist may be enough; if you are starting from an idea, look for product design. Most agencies on this site do both, so we rank each specialism separately.",
  },
  {
    question: "Is Digital Product Design Agencies free for companies hiring a design agency?",
    answer:
      "Yes. Every ranking, score and agency profile is open to read, with no sign-up and no paywall. Agencies cannot pay for placement either, so a free directory does not mean a sponsored one.",
  },
  {
    question: "Can an agency pay to rank higher?",
    answer:
      "No. Position in every ranking comes only from our published scoring model, and there is no paid placement anywhere in the directory.",
  },
  {
    question: "How do design agencies get listed?",
    answer:
      "Agencies apply through our List your agency page and join a manual review queue. An editor checks the website, company registration, LinkedIn presence, portfolio case studies and client references before the agency is ranked.",
  },
  {
    question: "How often are the rankings updated?",
    answer:
      "Listings are re-verified on a rolling 90-day cycle, and rankings are recalculated monthly. An agency that fails re-verification is flagged, then removed if the issue is not fixed within 30 days.",
  },
  {
    question: "How is this different from Clutch, Dribbble, or Behance?",
    answer:
      "Clutch is built on client reviews and also sells sponsored positions, so the top of a list can be bought. Dribbble and Behance rank individual shots by likes, which rewards visual polish over shipped products. We use Clutch reviews as one input to the results score, then add the evidence those sites leave out: whether the work is live, how the agency got there and who is on the team. Nobody can buy a position.",
  },
];
