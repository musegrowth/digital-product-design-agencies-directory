import Link from "next/link";
import { ArrowUpRight, BadgeCheck, MapPin, Star, Users } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Agency } from "@/lib/data/agencies";
import { getCategory } from "@/lib/data/categories";

export function AgencyAvatar({
  agency,
  className,
}: {
  agency: Agency;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-xl bg-gradient-to-br font-display text-xs font-bold text-white shadow-soft",
        agency.accent,
        className,
      )}
      aria-hidden
    >
      {agency.initials}
    </span>
  );
}

export function AgencyCard({
  agency,
  rank,
  className,
}: {
  agency: Agency;
  rank?: number;
  className?: string;
}) {
  const category = getCategory(agency.primaryCategory);

  return (
    <Link
      href={`/agencies/${agency.slug}`}
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-border bg-elevated p-5 transition-[border-color,box-shadow] duration-150 hover:border-border-strong hover:shadow-card sm:rounded-3xl sm:p-6",
        className,
      )}
    >
      {rank ? (
        <span className="absolute right-5 top-5 grid size-7 place-items-center rounded-full border border-border bg-surface font-display text-xs font-bold text-foreground">
          {rank}
        </span>
      ) : null}

      <div className="flex items-start gap-3.5">
        <AgencyAvatar agency={agency} className="size-11" />
        <div className="min-w-0 flex-1 pr-8">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-lg font-semibold text-foreground">
              {agency.name}
            </h3>
            {agency.verified ? (
              <BadgeCheck role="img" aria-label="Verified" className="size-4 shrink-0 text-success" />
            ) : null}
          </div>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3 shrink-0" />
            <span className="truncate">{agency.location}</span>
          </p>
        </div>
      </div>

      <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {agency.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {category ? (
          <span className="rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-soft-foreground">
            {category.name}
          </span>
        ) : null}
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-xs text-muted-foreground">
          <Users className="size-3" />
          {agency.teamSize}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Star aria-hidden className="size-3.5 fill-accent text-accent" />
          <span className="font-semibold tabular-nums text-foreground">
            {agency.rating}
            <span className="sr-only"> out of 5</span>
          </span>
          <span className="tabular-nums">
            ({agency.reviews}
            <span className="sr-only">{agency.reviews === 1 ? " review" : " reviews"}</span>)
          </span>
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground">
          View profile
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function AgencyRow({
  agency,
  rank,
}: {
  agency: Agency;
  rank?: number;
}) {
  const category = getCategory(agency.primaryCategory);

  return (
    <Link
      href={`/agencies/${agency.slug}`}
      className="group flex flex-col gap-4 rounded-2xl border border-border bg-elevated p-5 transition duration-300 hover:border-border-strong hover:shadow-card sm:flex-row sm:items-center sm:gap-5 sm:p-6"
    >
      {rank ? (
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary font-display text-xs font-bold text-primary-foreground">
          {rank}
        </span>
      ) : null}

      <AgencyAvatar agency={agency} className="size-12" />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="text-lg font-semibold text-foreground">
            {agency.name}
          </h3>
          {agency.verified ? (
            <BadgeCheck role="img" aria-label="Verified" className="size-4 text-success" />
          ) : null}
          {category ? (
            <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs text-muted-foreground">
              {category.name}
            </span>
          ) : null}
        </div>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {agency.tagline}
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="size-3" />
            {agency.location}
          </span>
          <span className="flex items-center gap-1">
            <Users className="size-3" />
            {agency.teamSize} people
          </span>
          <span>{agency.minProject} min. project</span>
          <span>{agency.hourlyRate}</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-border pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
        <span className="flex items-center gap-1.5 text-sm">
          <Star aria-hidden className="size-4 fill-accent text-accent" />
          <span className="font-semibold tabular-nums text-foreground">
            {agency.rating}
            <span className="sr-only"> out of 5</span>
          </span>
          <span className="text-xs tabular-nums text-muted-foreground">
            ({agency.reviews}
            <span className="sr-only">{agency.reviews === 1 ? " review" : " reviews"}</span>)
          </span>
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground">
          View profile
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
