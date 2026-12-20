import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { SpottedIn } from "@/components/sections/spotted-in";
import { CategoriesGrid } from "@/components/sections/categories-grid";
import { Steps } from "@/components/sections/steps";
import { FeaturedAgencies } from "@/components/sections/featured-agencies";
import { Trust } from "@/components/sections/trust";
import { FAQ } from "@/components/sections/faq";
import type { HeroSearchItem } from "@/components/sections/hero-search";
import { categories } from "@/lib/data/categories";
import { getListicle } from "@/lib/listicle";

export const metadata: Metadata = {
  title: {
    absolute: "Top Digital Product Design Agencies, Ranked and Verified",
  },
  description:
    "The curated directory of digital product design agencies. Compare product, web, and mobile design partners on portfolio quality, verified client evidence, and a public ranking method.",
  alternates: { canonical: "/" },
};

/** Specialisms plus ranked agencies, flattened for the hero search box. */
function buildSearchItems(): HeroSearchItem[] {
  const specialisms: HeroSearchItem[] = categories.map((category) => ({
    kind: "specialism",
    label: category.name,
    meta: category.group,
    href: `/categories/${category.slug}`,
    haystack: `${category.name} ${category.group} ${category.description}`.toLowerCase(),
  }));

  const ranking = getListicle("ui-ux-design");
  const agencies: HeroSearchItem[] = (ranking?.agencies ?? []).map((agency) => ({
    kind: "agency",
    label: agency.name,
    meta: [agency.location.label, agency.services[0]].filter(Boolean).join(" · "),
    href: `/agencies/${agency.slug}`,
    logoUrl: agency.logoUrl,
    haystack: agency.searchIndex,
  }));

  return [...specialisms, ...agencies];
}

export default function HomePage() {
  return (
    <>
      <Hero searchItems={buildSearchItems()} />
      <FeaturedAgencies />
      <SpottedIn />
      <CategoriesGrid />
      <Steps />
      <Trust />
      <FAQ />
    </>
  );
}
