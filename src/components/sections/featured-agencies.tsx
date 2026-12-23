import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Ban,
  MapPin,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

import { getFeaturedListicleAgencies } from "@/lib/listicle";
import { trustSignals } from "@/lib/data/site";
import type { ListicleAgency } from "@/lib/listicle/types";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { AgencyLogo } from "@/components/listicle/agency-card";

const trustIcons: Record<(typeof trustSignals)[number], LucideIcon> = {
  "No pay-to-play": Ban,
  "Human-curated": UserCheck,
  "Verified credentials": BadgeCheck,
};

function FeaturedAgencyCard({ agency }: { agency: ListicleAgency }) {
  const place = agency.location.city || agency.location.state;
  const service = agency.services[0];
  const cta = agency.profileExternal ? "Visit website" : "View profile";
  const Arrow = agency.profileExternal ? ArrowUpRight : ArrowRight;

  const linkClass =
    "after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-elevated transition-[border-color,box-shadow] duration-150 hover:border-accent/50 hover:shadow-card">
      <div className="flex flex-1 flex-col p-5">
        <AgencyLogo agency={agency} />

        <h3 className="mt-5 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
          {agency.profileHref ? (
            agency.profileExternal ? (
              <a
                href={agency.profileHref}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={linkClass}
              >
                {agency.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link href={agency.profileHref} className={linkClass}>
                {agency.name}
              </Link>
            )
          ) : (
            agency.name
          )}
        </h3>

        {agency.description ? (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {agency.description}
          </p>
        ) : null}

        {service || place ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {service ? (
              <li className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium leading-none text-muted-foreground">
                {service}
              </li>
            ) : null}
            {place ? (
              <li className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium leading-none text-muted-foreground">
                <MapPin aria-hidden className="size-3" />
                {place}
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>

      {agency.profileHref ? (
        <div
          aria-hidden
          className="flex items-center gap-1 border-t border-border bg-surface px-5 py-3.5 text-sm font-medium text-muted-foreground transition-colors group-hover:text-accent"
        >
          {cta}
          <Arrow className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </div>
      ) : null}
    </article>
  );
}

export function FeaturedAgencies() {
  const agencies = getFeaturedListicleAgencies(10);
  if (agencies.length === 0) return null;

  return (
    <Section className="bg-surface">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            title="Featured agencies"
            description="Top-ranked digital product design agencies, picked by our editors for portfolio quality and client evidence."
          >
            <ul className="flex flex-wrap items-center gap-2.5">
              {trustSignals.map((signal) => {
                const Icon = trustIcons[signal];
                return (
                  <li
                    key={signal}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-foreground shadow-soft"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-accent text-accent-foreground">
                      <Icon aria-hidden className="size-3.5" />
                    </span>
                    {signal}
                  </li>
                );
              })}
            </ul>
          </SectionHeading>
        </div>

        <Stagger
          stagger={0.06}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {agencies.map((agency) => (
            <StaggerItem key={agency.slug} className="h-full">
              <FeaturedAgencyCard agency={agency} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
