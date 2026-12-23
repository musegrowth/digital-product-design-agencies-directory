import Link from "next/link";

import { cn } from "@/lib/utils";
import { getListicle } from "@/lib/listicle";
import type { AgencyScores } from "@/lib/listicle/types";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { AgencyLogo } from "@/components/listicle/agency-card";

const RANKING_SLUG = "ui-ux-design";

/** Score columns, in display order. */
const scoreColumns: { key: keyof AgencyScores; label: string }[] = [
  { key: "design", label: "Design taste" },
  { key: "process", label: "Process" },
  { key: "results", label: "Results" },
  { key: "team", label: "Team depth" },
  { key: "total", label: "Total" },
];

function ScorePill({ value, strong }: { value?: number; strong?: boolean }) {
  if (value === undefined) {
    return <span className="text-sm text-muted-foreground">Not scored</span>;
  }
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-0.5 rounded-full px-2.5 py-1 font-mono text-sm font-semibold tabular-nums",
        strong
          ? "bg-accent text-accent-foreground"
          : "bg-accent-soft text-accent-soft-foreground",
      )}
    >
      {value.toFixed(1)}
      <span className="text-xs font-normal opacity-70">/10</span>
    </span>
  );
}

export function ComparisonTable() {
  const ranking = getListicle(RANKING_SLUG);
  const agencies = [...(ranking?.agencies ?? [])].sort((a, b) => a.rank - b.rank);
  if (!ranking || agencies.length === 0) return null;

  return (
    <Section id="compare" aria-labelledby="compare-heading" className="bg-background pb-0 sm:pb-0 lg:pb-0">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            title={<span id="compare-heading">The top digital product design agencies, compared</span>}
            description="Each agency is scored out of 10 on design taste, process, results and team depth. The total is the average of the four. Select an agency to open its full profile."
          />
        </div>

        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-border bg-elevated shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[64rem] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Top {agencies.length} digital product design agencies compared by pricing model,
                  with scores out of 10 for design taste, process, results and team depth
                </caption>
                <thead>
                  <tr className="border-b border-border bg-surface text-overline font-semibold uppercase text-muted-foreground">
                    <th scope="col" className="w-16 py-3.5 pl-5 pr-4 sm:pl-6">Rank</th>
                    <th scope="col" className="min-w-52 px-4 py-3.5">Agency</th>
                    <th scope="col" className="min-w-40 px-4 py-3.5">HQ</th>
                    <th scope="col" className="min-w-44 px-4 py-3.5">Pricing model</th>
                    {scoreColumns.map((column) => (
                      <th key={column.key} scope="col" className="px-4 py-3.5 last:pr-5 sm:last:pr-6">
                        {column.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {agencies.map((agency) => (
                    <tr
                      key={agency.slug}
                      className="transition-colors duration-150 hover:bg-surface/70"
                    >
                      <td className="py-4 pl-5 pr-4 sm:pl-6">
                        <span className="grid size-8 place-items-center rounded-full bg-surface font-display text-sm font-bold tabular-nums text-foreground ring-1 ring-border">
                          {agency.rank}
                        </span>
                      </td>
                      <th scope="row" className="px-4 py-4 font-normal">
                        <Link
                          href={agency.profileHref}
                          className="flex items-center gap-3 font-semibold text-foreground hover:text-accent"
                        >
                          <AgencyLogo agency={agency} className="size-9" />
                          {agency.name}
                        </Link>
                      </th>
                      <td className="px-4 py-4 text-foreground">
                        {agency.location.city || agency.location.country || (
                          <span className="text-muted-foreground">Not listed</span>
                        )}
                        {agency.location.city && agency.location.country ? (
                          <span className="block text-xs text-muted-foreground">
                            {agency.location.country}
                          </span>
                        ) : null}
                      </td>
                      <td className="max-w-56 px-4 py-4 leading-relaxed text-foreground">
                        {agency.pricingModel ?? (
                          <span className="text-muted-foreground">Not listed</span>
                        )}
                      </td>
                      {scoreColumns.map((column) => (
                        <td key={column.key} className="px-4 py-4 last:pr-5 sm:last:pr-6">
                          <ScorePill
                            value={agency.scores[column.key]}
                            strong={column.key === "total"}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-2 text-xs text-muted-foreground sm:hidden">
            Swipe the table sideways to see every column.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
