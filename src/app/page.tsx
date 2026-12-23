import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { SpottedIn } from "@/components/sections/spotted-in";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { TrackRecord } from "@/components/sections/track-record";
import { Steps } from "@/components/sections/steps";
import { FeaturedAgencies } from "@/components/sections/featured-agencies";
import { HiringGuide } from "@/components/sections/hiring-guide";
import { FAQ } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: {
    absolute: "Top Digital Product Design Agencies, Ranked and Verified",
  },
  description:
    "The curated directory of digital product design agencies. Compare product, web, and mobile design partners on portfolio quality, verified client evidence, and a public ranking method.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedAgencies />
      <ComparisonTable />
      <TrackRecord />
      <SpottedIn />
      <Steps />
      <HiringGuide />
      <FAQ />
    </>
  );
}
