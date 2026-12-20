import type { Metadata } from "next";

import { serviceStats } from "@/lib/directory";
import { getFeaturedListicleAgencies } from "@/lib/listicle";
import { PageHeader } from "@/components/layout/page-header";
import { AgenciesBrowser } from "@/components/agencies-browser";
import { Container, Section } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "All Ranked Design Agencies",
  description:
    "Every agency we rank, best rank first. Filter by service, industry, team size, and country, then open any agency's profile.",
  alternates: { canonical: "/agencies" },
};

export default function AgenciesPage() {
  const agencies = getFeaturedListicleAgencies(Number.MAX_SAFE_INTEGER);
  const stats = serviceStats(agencies);

  const sentences = [`Every agency we rank, best rank first.`];
  if (stats.rated > 0 && stats.medianRating !== undefined) {
    sentences.push(
      `${stats.rated} of the ${stats.total} carry a Clutch rating (median ${stats.medianRating.toFixed(1)} across ${stats.reviews.toLocaleString()} reviews)${
        stats.topCountry
          ? `, and ${stats.topCountry.count} are headquartered in ${/^United /.test(stats.topCountry.label) ? "the " : ""}${stats.topCountry.label}`
          : ""
      }.`,
    );
  }
  sentences.push("Filters run in your browser, and nothing here is sponsored.");

  return (
    <>
      <PageHeader
        title={`All ${stats.total} digital product design agencies`}
        description={sentences.join(" ")}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Agencies" }]}
      />

      <Section className="bg-background pt-0 sm:pt-0 lg:pt-0">
        <Container size="wide">
          <AgenciesBrowser agencies={agencies} />
        </Container>
      </Section>
    </>
  );
}
