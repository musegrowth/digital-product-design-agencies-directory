"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Building2, LayoutGrid, Search } from "lucide-react";

import { cn } from "@/lib/utils";

export type HeroSearchItem = {
  kind: "specialism" | "agency";
  label: string;
  /** Secondary line: group for a specialism, location for an agency. */
  meta: string;
  href: string;
  /** Agency mark, when one is on file. */
  logoUrl?: string;
  /** Lowercased text the query is matched against. */
  haystack: string;
};

/** Where a free-text search lands: the full ranking, filtered by the query. */
const RESULTS_PATH = "/categories/ui-ux-design";

const MAX_SPECIALISMS = 4;
const MAX_AGENCIES = 5;

export function HeroSearch({ items }: { items: HeroSearchItem[] }) {
  const router = useRouter();
  const listId = React.useId();
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);

  const results = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    const match = (item: HeroSearchItem) => item.haystack.includes(needle);
    return [
      ...items.filter((i) => i.kind === "specialism" && match(i)).slice(0, MAX_SPECIALISMS),
      ...items.filter((i) => i.kind === "agency" && match(i)).slice(0, MAX_AGENCIES),
    ];
  }, [items, query]);

  const showList = open && query.trim().length > 0;

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const picked = results[active];
    if (picked) return go(picked.href);
    const q = query.trim();
    go(q ? `${RESULTS_PATH}?q=${encodeURIComponent(q)}` : RESULTS_PATH);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActive((index) => (results.length ? (index + 1) % results.length : -1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) =>
        results.length ? (index <= 0 ? results.length - 1 : index - 1) : -1,
      );
    } else if (event.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  };

  const optionId = (index: number) => `${listId}-option-${index}`;
  const specialisms = results.filter((r) => r.kind === "specialism");
  const agencies = results.filter((r) => r.kind === "agency");

  const renderOption = (item: HeroSearchItem) => {
    const index = results.indexOf(item);
    const Icon = item.kind === "specialism" ? LayoutGrid : Building2;
    return (
      <li
        key={`${item.kind}-${item.href}-${item.label}`}
        id={optionId(index)}
        role="option"
        aria-selected={index === active}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => go(item.href)}
        onMouseEnter={() => setActive(index)}
        className={cn(
          "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5",
          index === active ? "bg-accent-soft" : "hover:bg-surface",
        )}
      >
        {item.logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- 32px decorative mark
          <img
            src={item.logoUrl}
            alt=""
            width={32}
            height={32}
            className="size-8 shrink-0 rounded-md border border-border object-cover"
          />
        ) : (
          <span
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-md",
              item.kind === "specialism"
                ? "bg-accent text-accent-foreground"
                : "bg-cta-soft text-cta-soft-foreground",
            )}
          >
            <Icon aria-hidden className="size-4" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-foreground">
            {item.label}
          </span>
          <span className="block truncate text-xs text-muted-foreground">
            {item.meta}
          </span>
        </span>
      </li>
    );
  };

  return (
    <form
      role="search"
      action={RESULTS_PATH}
      method="get"
      onSubmit={onSubmit}
      className="relative w-full max-w-2xl text-left"
    >
      <label htmlFor={`${listId}-input`} className="sr-only">
        Search design agencies and specialisms
      </label>

      <div className="flex items-center gap-2 rounded-md bg-white p-1.5 shadow-lift">
        <Search aria-hidden className="ml-3 size-5 shrink-0 text-muted-foreground" />
        <input
          id={`${listId}-input`}
          name="q"
          type="search"
          autoComplete="off"
          enterKeyHint="search"
          spellCheck={false}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 && showList ? optionId(active) : undefined}
          placeholder="Try “SaaS UI/UX”, “brand design” or an agency name"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent py-3 text-base text-[#10121a] outline-none placeholder:text-[#5b6070] [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-sm bg-cta px-5 text-base font-bold text-cta-foreground transition-colors duration-150 hover:bg-cta-hover sm:px-7"
        >
          <span className="hidden sm:inline">Search</span>
          <Search aria-hidden className="size-4 sm:hidden" />
          <span className="sr-only sm:hidden">Search</span>
        </button>
      </div>

      {showList ? (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-md border border-border bg-elevated p-2 shadow-lift">
          {results.length ? (
            <ul id={listId} role="listbox" aria-label="Suggestions" className="flex flex-col">
              {specialisms.length ? (
                <li role="presentation" className="px-3 pb-1 pt-2 text-overline text-muted-foreground">
                  Specialisms
                </li>
              ) : null}
              {specialisms.map(renderOption)}
              {agencies.length ? (
                <li role="presentation" className="px-3 pb-1 pt-3 text-overline text-muted-foreground">
                  Agencies
                </li>
              ) : null}
              {agencies.map(renderOption)}
            </ul>
          ) : (
            <p id={listId} className="px-3 py-3 text-sm text-muted-foreground">
              No exact match. Press Enter to search the full ranking for “
              {query.trim()}”.
            </p>
          )}
        </div>
      ) : null}
    </form>
  );
}
