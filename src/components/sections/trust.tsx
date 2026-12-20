import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { trustPillars } from "@/lib/data/marketing";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function Trust() {
  return (
    <Section className="bg-background">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              title="Why teams trust Digital Product Design Agencies"
              description="We built Digital Product Design Agencies because hiring a design partner deserves better than pay-to-play directories and portfolios judged on screenshots alone."
            />
            <Button asChild variant="accent" size="lg" className="mt-8">
              <Link href="/how-we-rank">
                Our Methodology
                <ArrowRight />
              </Link>
            </Button>
          </div>

          <Stagger
            stagger={0.1}
            className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-elevated lg:col-span-7"
          >
            {trustPillars.map((pillar) => (
              <StaggerItem
                key={pillar.title}
                className="flex items-start gap-5 p-6 sm:p-8"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <pillar.icon aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
