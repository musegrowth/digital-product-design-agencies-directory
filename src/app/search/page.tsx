import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { AgencySearch } from "@/components/agency-search";
import { CTA } from "@/components/sections/cta";
import { Container, Section } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Search Design Agencies",
  description:
    "Filter vetted digital product design agencies by specialism, team size, minimum project value, industry, and location.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return (
    <>
      <PageHeader
        title="Search digital product design agencies"
        description="Filter by specialism, team size, minimum project value, industry, and location. Every listing shown has passed an editor’s review."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />

      <Section className="bg-background">
        <Container size="wide">
          <AgencySearch />
        </Container>
      </Section>

      <CTA
        title="Let us build the shortlist for you"
        description="Send one brief with your scope, budget, and timeline. We suggest matched agencies, and nothing reaches them until you approve the shortlist."
        primary={{ label: "Submit a project", href: "/submit-project" }}
        secondary={{ label: "Browse categories", href: "/categories" }}
      />
    </>
  );
}
