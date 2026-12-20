import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Ban, FileSearch, Scale, ShieldCheck, X } from "lucide-react";

import { faqs, rankingFactors } from "@/lib/data/marketing";
import { PageHeader } from "@/components/layout/page-header";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "How We Rank Design Agencies",
  description:
    "Our full ranking method for digital product design agencies: the five scored factors and their weightings, the verification every agency passes, and what we refuse to do.",
  alternates: { canonical: "/how-we-rank" },
};

const verificationSteps = [
  {
    title: "Application review",
    description:
      "Every submission is read by an editor. Agencies without published case studies that show their process and outcomes are rejected at this stage.",
  },
  {
    title: "Portfolio and credential checks",
    description:
      "Company registration, named clients, and case-study authorship are checked against primary sources, never against the agency’s own claims.",
  },
  {
    title: "Reference calls",
    description:
      "At least two named client references are contacted directly to confirm scope, outcome, and how the engagement ran.",
  },
  {
    title: "Scoring and publication",
    description:
      "The agency is scored against the five weighted factors, placed in specialism rankings, and re-verified on a rolling 90-day cycle.",
  },
];

const refusals = [
  {
    title: "We don’t sell placement",
    description:
      "No agency can buy a higher position, a top-list slot, or a ‘featured’ badge. Commercial relationships are disclosed on the profile.",
  },
  {
    title: "We don’t scrape listings",
    description:
      "Every profile originates from an application reviewed by a human. We do not populate the directory from scraped or purchased databases.",
  },
  {
    title: "We don’t rank on looks alone",
    description:
      "Polished shots and review counts are easy to manufacture. They inform context but never drive position. Verified evidence and design process do.",
  },
];

export default function HowWeRankPage() {
  return (
    <>
      <PageHeader
        title="How we rank digital product design agencies"
        description="Teams hiring a design partner should never have to guess why a studio appears where it does. This is the complete scoring model, published in full and applied the same way to every specialism."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "How We Rank" }]}
        actions={
          <Button asChild size="lg">
            <Link href="/categories/services">
              See the rankings
              <ArrowRight />
            </Link>
          </Button>
        }
      />

      {/* Scoring model */}
      <Section className="bg-background">
        <Container size="wide">
          <SectionHeading
            align="left"
            title="Five factors, fixed weightings"
            description="The same five factors are scored for every agency in every specialism. Weightings do not change by specialism, and they do not change by payment."
          />

          <Stagger stagger={0.08} className="mt-12 flex flex-col gap-3">
            {rankingFactors.map((factor) => (
              <StaggerItem
                key={factor.name}
                className="group flex flex-col gap-4 rounded-2xl border border-border bg-elevated p-5 transition duration-300 hover:border-border-strong hover:shadow-card sm:flex-row sm:items-center sm:gap-6 sm:rounded-3xl sm:p-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-surface text-foreground transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent-soft group-hover:text-accent-soft-foreground">
                  <factor.icon className="size-5" />
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    {factor.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {factor.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4 sm:w-56">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-foreground/80 transition-colors duration-300 group-hover:bg-accent"
                      style={{ width: `${factor.weight * 3.2}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-display text-lg font-bold tabular-nums text-foreground">
                    {factor.weight}%
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal
            delay={0.1}
            className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 sm:rounded-3xl sm:p-6"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-background text-brand">
              <Scale className="size-4" />
            </span>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Scores are recalculated monthly. When two agencies score within one
              point of each other, the tie is broken by measured responsiveness
              on briefs sent through the directory, not by tenure, spend, or
              relationship.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Verification */}
      <Section id="verification" className="border-y border-border bg-surface">
        <Container size="wide">
          <SectionHeading
            align="left"
            title="What every agency passes before publication"
            description="Not every application is accepted. Verification is completed before a listing goes live, then repeated on a rolling 90-day cycle."
          />

          <Stagger
            stagger={0.08}
            className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
          >
            {verificationSteps.map((step, index) => (
              <StaggerItem
                key={step.title}
                className="relative flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 sm:rounded-3xl"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-primary font-display text-xs font-bold text-primary-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1} className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { value: String(rankingFactors.length), label: "scored ranking factors", icon: FileSearch },
              { value: "90 days", label: "re-verification cycle", icon: ShieldCheck },
              { value: "2+", label: "client references per listing", icon: Scale },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-2xl border border-border bg-elevated p-5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-foreground">
                  <item.icon className="size-4" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-foreground">
                    {item.value}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* What we don't do */}
      <Section className="bg-background">
        <Container size="wide">
          <SectionHeading
            align="left"
            title="What we refuse to do"
            description="A directory is only useful if its incentives are visible. These three commitments are the reason the rest of the model holds."
          />

          <Stagger
            stagger={0.08}
            className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {refusals.map((item) => (
              <StaggerItem
                key={item.title}
                className="group flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-card sm:rounded-3xl"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-foreground">
                  <Ban className="size-5" />
                </span>
                <h3 className="mt-5 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <X className="size-4 text-danger" />
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <FAQ items={faqs.slice(0, 5)} />

      <CTA
        title="Use the method in your next agency review"
        description="Every ranking on Digital Product Design Agencies can be traced back to this model. If a placement ever looks wrong, tell us and we’ll show the score."
        primary={{ label: "Browse the rankings", href: "/categories/services" }}
        secondary={{ label: "Contact the editorial team", href: "/contact" }}
      />
    </>
  );
}
