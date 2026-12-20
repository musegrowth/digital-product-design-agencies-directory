"use client";

import * as React from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { agencies } from "@/lib/data/agencies";
import { categories } from "@/lib/data/categories";
import { AgencyRow } from "@/components/agency-card";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";

type SortKey = "rating" | "reviews" | "name";

// Options must match the `teamSize` / `minProject` strings in agencies.ts exactly.
const teamSizes = ["Any size", "2–10", "10–50", "50–100", "100–250", "250–500"];
const budgets = [
  "Any budget",
  "$1,000+",
  "$2,500+",
  "$5,000+",
  "$10,000+",
  "$25,000+",
  "$50,000+",
  "$100,000+",
];

export function AgencySearch() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [teamSize, setTeamSize] = React.useState(teamSizes[0]!);
  const [budget, setBudget] = React.useState(budgets[0]!);
  const [sort, setSort] = React.useState<SortKey>("rating");

  const results = React.useMemo(() => {
    const needle = query.trim().toLowerCase();

    const filtered = agencies.filter((agency) => {
      const matchesQuery =
        !needle ||
        agency.name.toLowerCase().includes(needle) ||
        agency.description.toLowerCase().includes(needle) ||
        agency.location.toLowerCase().includes(needle) ||
        agency.industries.some((industry) =>
          industry.toLowerCase().includes(needle),
        );

      const matchesCategory =
        category === "all" || agency.categories.includes(category);

      const matchesTeam = teamSize === teamSizes[0] || agency.teamSize === teamSize;
      const matchesBudget = budget === budgets[0] || agency.minProject === budget;

      return matchesQuery && matchesCategory && matchesTeam && matchesBudget;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "reviews") return b.reviews - a.reviews;
      return b.rating - a.rating;
    });
  }, [query, category, teamSize, budget, sort]);

  const hasAgencies = agencies.length > 0;

  const isFiltered =
    Boolean(query) ||
    category !== "all" ||
    teamSize !== teamSizes[0] ||
    budget !== budgets[0];

  const reset = () => {
    setQuery("");
    setCategory("all");
    setTeamSize(teamSizes[0]!);
    setBudget(budgets[0]!);
    setSort("rating");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
      {/* Filters */}
      <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-border bg-elevated p-5 sm:rounded-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-overline flex items-center gap-2 text-foreground">
              <SlidersHorizontal className="size-4" />
              Filters
            </h2>
            {isFiltered ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <RotateCcw className="size-3" />
                Clear filters
              </button>
            ) : null}
          </div>

          <div className="mt-5 flex flex-col gap-4">
            <div>
              <label
                htmlFor="filter-category"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
              >
                Specialism
              </label>
              <Select
                id="filter-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="all">All specialisms</option>
                {categories.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label
                htmlFor="filter-team"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
              >
                Team size
              </label>
              <Select
                id="filter-team"
                value={teamSize}
                onChange={(event) => setTeamSize(event.target.value)}
              >
                {teamSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label
                htmlFor="filter-budget"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
              >
                Minimum project
              </label>
              <Select
                id="filter-budget"
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
              >
                {budgets.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 sm:rounded-3xl">
          <p className="text-sm font-semibold text-foreground">
            Can’t find the right fit?
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Submit a brief and our editors will hand-match design agencies for
            you. Nothing reaches an agency until you approve the shortlist.
          </p>
          <Button asChild size="sm" className="mt-4 w-full">
            <a href="/submit-project">Submit a project</a>
          </Button>
        </div>
      </aside>

      {/* Results */}
      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="agency-search" className="sr-only">
              Search agencies
            </label>
            <Input
              id="agency-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, specialism, industry, or location…"
              className="h-12 pl-11"
            />
          </div>

          <Select
            aria-label="Sort results"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="h-12 sm:w-48"
          >
            <option value="rating">Highest rated</option>
            <option value="reviews">Most reviewed</option>
            <option value="name">Alphabetical</option>
          </Select>
        </div>

        {hasAgencies ? (
          <p role="status" className="mt-5 text-sm text-muted-foreground">
            <span className="font-medium tabular-nums text-foreground">{results.length}</span>{" "}
            {results.length === 1 ? "agency matches" : "agencies match"} your
            criteria
          </p>
        ) : null}

        {!hasAgencies ? (
          <div className="mt-5 rounded-2xl border border-dashed border-border-strong bg-surface p-12 text-center sm:rounded-3xl">
            <p className="text-sm font-medium text-foreground">
              Agencies are being added
            </p>
            <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
              Our editors are reviewing digital product design agencies now. Submit a
              project and we’ll suggest a shortlist. Nothing reaches an agency
              until you approve it.
            </p>
            <Button asChild size="md" variant="outline" className="mt-5">
              <a href="/submit-project">Submit a project</a>
            </Button>
          </div>
        ) : results.length ? (
          <div className="mt-5 flex flex-col gap-3">
            {results.map((agency) => (
              <AgencyRow key={agency.slug} agency={agency} />
            ))}
          </div>
        ) : (
          <div
            className={cn(
              "mt-5 rounded-2xl border border-dashed border-border-strong bg-surface p-12 text-center sm:rounded-3xl",
            )}
          >
            <p className="text-sm font-medium text-foreground">
              No agencies match these filters
            </p>
            <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
              Try widening the specialism or budget filter, or submit a brief
              and we’ll match you by hand.
            </p>
            <Button size="md" variant="outline" onClick={reset} className="mt-5">
              <RotateCcw />
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
