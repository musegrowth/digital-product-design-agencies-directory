import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Download,
  FileSpreadsheet,
  Lock,
  Share2,
  Users,
} from "lucide-react";

import { steps } from "@/lib/data/marketing";
import { PageHeader } from "@/components/layout/page-header";
import { StatsBar } from "@/components/sections/stats-bar";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "For Teams Hiring a Design Agency",
  description:
    "Private shortlists, custom scorecards, one brief to many approved agencies, and exports, built for teams hiring a digital product design partner.",
  alternates: { canonical: "/for-enterprises" },
};

const capabilities = [
  {
    title: "Private team shortlists",
    description:
      "Build shortlists your product, design, and marketing leads can see, comment on, and approve, without another spreadsheet.",
    icon: Users,
  },
  {
    title: "Custom scorecards",
    description:
      "Reweight the ranking model against your own criteria: research depth, accessibility, industry experience, or team size.",
    icon: FileSpreadsheet,
  },
  {
    title: "One brief, many agencies",
    description:
      "Send one brief to every agency you approve and track replies, declines, and proposals in one place.",
    icon: Share2,
  },
  {
    title: "Shortlist exports",
    description:
      "Export profiles, verification notes, and scores to CSV, or pull them through a read-only API.",
    icon: Download,
  },
  {
    title: "SSO and audit logs",
    description:
      "SAML SSO, SCIM provisioning, and a full record of who shortlisted which agency, and when.",
    icon: Lock,
  },
  {
    title: "Dedicated design-sourcing advisor",
    description:
      "A named advisor who knows design hiring, prepares comparisons, and joins your agency review calls.",
    icon: Users,
  },
];

const outcomes = [
  "Compare agencies on case studies, not screenshots",
  "Shortlists backed by a published scoring rationale",
  "Client references checked before your first call",
  "Nothing reaches an agency until you approve the shortlist",
];

export default function ForEnterprisesPage() {
  return (
    <>
      <PageHeader
        title="Hire a design partner on evidence, not guesswork"
        description="Digital Product Design Agencies gives founders, product leaders, and marketing teams one verified source of design agency information, with the tools to go from brief to signed proposal."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "For Enterprises" }]}
        actions={
          <>
            <Button asChild size="lg">
              <Link href="/submit-project">
                Submit a project
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Book a walkthrough</Link>
            </Button>
          </>
        }
      >
        <Reveal
          delay={0.15}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {outcomes.map((outcome) => (
            <div
              key={outcome}
              className="flex items-start gap-2.5 rounded-2xl border border-border bg-elevated p-4"
            >
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                <Check className="size-2.5" />
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">
                {outcome}
              </span>
            </div>
          ))}
        </Reveal>
      </PageHeader>

      <StatsBar />

      <Section className="bg-background">
        <Container size="wide">
          <SectionHeading
            align="left"
            title="Everything your hiring team needs in one place"
            description="Free for buyers to browse and shortlist. Enterprise plans add the collaboration, governance, and exports that larger organisations need."
          />

          <Stagger
            stagger={0.06}
            className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            {capabilities.map((capability) => (
              <StaggerItem
                key={capability.title}
                className="group flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-card sm:rounded-3xl"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-foreground transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent-soft group-hover:text-accent-soft-foreground">
                  <capability.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {capability.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {capability.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section className="border-y border-border bg-surface">
        <Container size="wide">
          <SectionHeading
            align="left"
            title="How teams use Digital Product Design Agencies"
          />

          <Stagger
            stagger={0.1}
            className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5"
          >
            {steps.map((step) => (
              <StaggerItem
                key={step.number}
                className="flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 sm:rounded-3xl"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary font-display text-xs font-bold text-primary-foreground">
                    {step.number}
                  </span>
                  <step.icon className="size-5 text-accent" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
                <ul className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                  {step.detail.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                        <Check className="size-2.5" />
                      </span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal
            delay={0.1}
            className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-elevated p-6 sm:flex-row sm:rounded-3xl"
          >
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                Hiring for a regulated product?
              </span>{" "}
              We answer security and data-handling questionnaires in full, in
              writing.
            </p>
            <Button asChild size="md" variant="outline" className="shrink-0">
              <Link href="/contact">
                Request our documentation
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </Section>


      <CTA
        title="Start your next agency search with verified evidence"
        description="Browse, compare, and shortlist for free. Add the team workspace when you need governance and exports."
        primary={{ label: "Submit a project", href: "/submit-project" }}
        secondary={{ label: "See enterprise rewards", href: "/for-enterprises/rewards" }}
      />
    </>
  );
}
