export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  accent: string;
  rating: number;
  featured?: boolean;
};

/**
 * PLACEHOLDER testimonials. The names, roles, and companies below are
 * fictional and must be replaced with real, attributable quotes (with
 * permission) before launch. Keep the same shape when swapping them in.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Every other list ranks studios on how their Dribbble shots look. Here I could read why each agency was ranked, so I could explain the shortlist to our founders.",
    name: "Dana Whitfield",
    role: "Head of Product",
    company: "Meridian Financial",
    initials: "DW",
    accent: "from-green-400 to-emerald-600",
    rating: 5,
    featured: true,
  },
  {
    quote:
      "The case-study reviews told me more than three intro calls would have: the problem, the research, and what actually shipped.",
    name: "Marcus Lin",
    role: "VP of Product",
    company: "Arcus Health",
    initials: "ML",
    accent: "from-teal-400 to-cyan-600",
    rating: 5,
    featured: true,
  },
  {
    quote:
      "The filters match how we scope design work: specialism, budget, team size, and industry in one view.",
    name: "Priya Raghunathan",
    role: "Design Director",
    company: "Stanton Group",
    initials: "PR",
    accent: "from-lime-400 to-green-600",
    rating: 5,
  },
  {
    quote:
      "We approved four studios for our brief and had scoped proposals back within a week. Nothing reached an agency until we said so.",
    name: "Tom Ashby",
    role: "Co-founder and CEO",
    company: "Portside",
    initials: "TA",
    accent: "from-emerald-400 to-teal-600",
    rating: 5,
  },
  {
    quote:
      "The reference checks flagged a studio whose case study belonged to another agency. That one detail justified the whole process.",
    name: "Sofia Marchetti",
    role: "Head of Design",
    company: "Ferrous",
    initials: "SM",
    accent: "from-emerald-500 to-green-700",
    rating: 5,
    featured: true,
  },
  {
    quote:
      "We needed accessibility depth, not just good-looking UI. Being able to filter for WCAG work saved us a round of interviews.",
    name: "Jordan Okafor",
    role: "Product Design Lead",
    company: "Halcyon Software",
    initials: "JO",
    accent: "from-cyan-400 to-teal-700",
    rating: 5,
  },
  {
    quote:
      "The briefs we get through the directory are clear about scope and budget, and none of them came from a paid placement.",
    name: "Elena Vasquez",
    role: "Founder",
    company: "Studio Parallel",
    initials: "EV",
    accent: "from-green-500 to-teal-700",
    rating: 5,
  },
  {
    quote:
      "Seeing real minimum project values and team sizes up front meant our first calls were about the work, not about fit.",
    name: "Ben Kirkland",
    role: "Marketing Director",
    company: "Cavendish",
    initials: "BK",
    accent: "from-lime-500 to-emerald-700",
    rating: 5,
  },
  {
    quote:
      "We compared design studios across three time zones from one screen. For a product redesign, that consistency mattered.",
    name: "Aiko Tanaka",
    role: "Director of Digital Experience",
    company: "Norvik",
    initials: "AT",
    accent: "from-teal-400 to-emerald-600",
    rating: 5,
  },
];
