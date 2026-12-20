import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Check, Gift, Sparkles } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Enterprise Rewards",
  description:
    "Verified buyers earn credits for submitting project briefs, completing reference calls, and sharing outcome data on design engagements that improves rankings for everyone.",
  alternates: { canonical: "/for-enterprises/rewards" },
};

const tiers = [
  {
    name: "Verified Buyer",
    requirement: "Complete workspace verification",
    reward: "$250 in credits",
    perks: [
      "Private shortlists for up to 5 seats",
      "Priority routing on submitted briefs",
      "Quarterly design pricing benchmark report",
    ],
  },
  {
    name: "Contributing Buyer",
    requirement: "Submit 3 projects and 1 outcome report",
    reward: "$1,000 in credits",
    perks: [
      "Everything in Verified Buyer",
      "Custom scorecard weightings",
      "Named design-sourcing advisor",
      "Early access to unpublished rankings",
    ],
    featured: true,
  },
  {
    name: "Programme Partner",
    requirement: "Annual agreement with outcome sharing",
    reward: "Custom credit pool",
    perks: [
      "Everything in Contributing Buyer",
      "SSO, SCIM, and audit logs",
      "One brief to many agencies, plus API access",
      "Editorial input on specialism coverage",
    ],
  },
];

const rewardsFaq = [
  {
    question: "What can credits be redeemed against?",
    answer:
      "Credits apply to team workspace seats, custom scorecard configuration, and advisor hours. They cannot be transferred to agencies, and they never influence ranking position.",
  },
  {
    question: "What counts as an outcome report?",
    answer:
      "A short structured form completed after a design engagement ends: what was delivered, how research and handoff went, timeline and budget accuracy, and whether you would rehire. It takes a few minutes and feeds directly into the client evidence factor.",
  },
  {
    question: "Does contributing data affect which agencies we see?",
    answer:
      "No. Outcome data improves scoring accuracy across the directory for everyone. Your shortlists are never reordered based on what you contribute, and your submissions are anonymised before they affect any public score.",
  },
  {
    question: "Who is eligible?",
    answer:
      "Companies with a verified company domain and at least one agency hired through the directory. Agencies and resellers are not eligible for the buyer rewards programme.",
  },
];

export default function RewardsPage() {
  return (
    <>
      <PageHeader
        title="Share how the engagement went, earn workspace credits"
        description="The rankings get sharper when buyers tell us what actually happened after the design work began. Enterprise Rewards pays you back for that signal in credits, never in ranking influence."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Enterprises", href: "/for-enterprises" },
          { label: "Rewards" },
        ]}
        actions={
          <>
            <Button asChild size="lg">
              <Link href="/contact">
                Apply for rewards
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/for-enterprises">Buyer overview</Link>
            </Button>
          </>
        }
      />

      <Section className="bg-background">
        <Container size="wide">
          <SectionHeading
            title="Three tiers, one principle"
            description="Rewards scale with the quality of the signal you contribute, never with what you spend."
          />

          <Stagger
            stagger={0.1}
            className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {tiers.map((tier) => (
              <StaggerItem key={tier.name} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-6 transition duration-300 sm:rounded-3xl sm:p-7 ${
                    tier.featured
                      ? "border-foreground/20 bg-elevated shadow-lift"
                      : "border-border bg-elevated hover:-translate-y-1 hover:border-border-strong hover:shadow-card"
                  }`}
                >
                  {tier.featured ? (
                    <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                      <Sparkles className="size-3" />
                      Recommended
                    </span>
                  ) : null}

                  <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-foreground">
                    {tier.featured ? (
                      <Award className="size-5" />
                    ) : (
                      <Gift className="size-5" />
                    )}
                  </span>

                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {tier.requirement}
                  </p>

                  <p className="mt-5 font-display text-3xl font-bold tracking-display text-foreground">
                    {tier.reward}
                  </p>

                  <ul className="mt-6 flex flex-col gap-3 border-t border-border pt-5">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                          <Check className="size-2.5" />
                        </span>
                        <span className="text-sm leading-relaxed text-muted-foreground">
                          {perk}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <FAQ items={rewardsFaq} />

      <CTA
        title="Join the rewards programme"
        description="Verification takes about two business days. Credits are issued as soon as your workspace is confirmed."
        primary={{ label: "Apply now", href: "/contact" }}
        secondary={{ label: "Our Methodology", href: "/how-we-rank" }}
      />
    </>
  );
}
