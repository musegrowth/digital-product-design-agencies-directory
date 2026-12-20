"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { BadgeCheck, MapPin, Search, SlidersHorizontal, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { rankingFactors } from "@/lib/data/marketing";

// Decorative preview only: fictional studios, not ranked agencies.
const rows = [
  { rank: 1, name: "Northbeam Studio", location: "Boston, MA", score: 98, tag: "Product Design", accent: "from-green-600 to-teal-800", initials: "NS" },
  { rank: 2, name: "Fieldnote Design", location: "Austin, TX", score: 96, tag: "UX Research", accent: "from-emerald-600 to-green-800", initials: "FD" },
  { rank: 3, name: "Studio Parallel", location: "London, UK", score: 94, tag: "SaaS Product Design", accent: "from-lime-600 to-teal-800", initials: "SP" },
  { rank: 4, name: "Atlas & Pine", location: "Berlin, DE", score: 92, tag: "Mobile App Design", accent: "from-teal-600 to-emerald-800", initials: "AP" },
];

const filters = ["Case studies", "$25k+ budget", "Figma", "WCAG 2.2"];

const specialisms = ["UI/UX Design", "Product Design", "UX Research", "Mobile App Design"];

export function HeroMockup() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateRaw = useTransform(scrollYProgress, [0, 0.35], [14, 0]);
  const scaleRaw = useTransform(scrollYProgress, [0, 0.35], [0.94, 1]);
  const rotateX = useSpring(rotateRaw, { stiffness: 120, damping: 26 });
  const scale = useSpring(scaleRaw, { stiffness: 120, damping: 26 });
  // Scroll-linked values live in `style`, which MotionConfig can't gate.
  const reduce = useReducedMotion();

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Preview of a ranked UI/UX design agency search with filters"
      className="relative mx-auto w-full max-w-5xl [perspective:1600px]"
    >
      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-16 -top-10 bottom-0 -z-10 animate-pulse-glow rounded-[3rem] bg-[radial-gradient(60%_50%_at_50%_40%,color-mix(in_oklab,var(--accent)_38%,transparent),transparent_70%)] blur-2xl"
      />

      <motion.div
        style={reduce ? undefined : { rotateX, scale, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative origin-top overflow-hidden rounded-2xl border border-border bg-elevated shadow-lift sm:rounded-3xl"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-muted-foreground/25" />
            <span className="size-2.5 rounded-full bg-muted-foreground/25" />
            <span className="size-2.5 rounded-full bg-accent/70" />
          </div>
          <div className="mx-auto hidden w-full max-w-xs items-center justify-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground sm:flex">
            <span className="size-1.5 rounded-full bg-success" />
            digitalproductdesignagencies.com/search
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="hidden flex-col gap-5 border-r border-border bg-surface/60 p-4 lg:flex">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
              <Search className="size-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Search agencies
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="text-overline text-muted-foreground">
                Specialism
              </p>
              {specialisms.map(
                (item, index) => (
                  <div
                    key={item}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs",
                      index === 0
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        index === 0 ? "bg-accent" : "bg-muted-foreground/40",
                      )}
                    />
                    {item}
                  </div>
                ),
              )}
            </div>

            <div className="mt-auto rounded-xl border border-border bg-background p-3">
              <p className="text-xs text-muted-foreground">Your shortlist</p>
              <p className="font-display text-lg font-bold text-foreground">3 saved</p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full w-4/5 rounded-full bg-accent" />
              </div>
            </div>
          </aside>

          {/* Main panel */}
          <div className="flex flex-col gap-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-lg font-semibold text-foreground ">
                  UI/UX Design Agencies
                </p>
                <p className="text-xs text-muted-foreground">
                  Sample ranking · preview
                </p>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1.5 text-xs text-muted-foreground">
                <SlidersHorizontal className="size-3" />
                Filters
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {filters.map((filter) => (
                <span
                  key={filter}
                  className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs text-muted-foreground"
                >
                  {filter}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              {rows.map((row, index) => (
                <motion.div
                  key={row.name}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.3 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-2.5 transition-colors sm:p-3",
                    index === 0
                      ? "border-accent/40 bg-accent-soft/50"
                      : "border-border bg-background",
                  )}
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
                    {row.rank}
                  </span>

                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-xs font-bold text-white sm:size-9",
                      row.accent,
                    )}
                  >
                    {row.initials}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-xs font-semibold text-foreground sm:text-sm">
                        {row.name}
                      </p>
                      <BadgeCheck className="size-3 shrink-0 text-success" />
                    </div>
                    <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <MapPin className="size-2.5" />
                      {row.location} · {row.tag}
                    </p>
                  </div>

                  <div className="hidden w-24 shrink-0 sm:block">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: row.score / 100 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.4 + index * 0.1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full w-full origin-left rounded-full bg-foreground"
                      />
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1 text-xs font-semibold text-foreground">
                    <Star className="size-3 fill-accent text-accent" />
                    {(row.score / 20).toFixed(1)}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating stat card */}
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-6 -left-2 hidden rounded-2xl border border-border bg-elevated p-3.5 shadow-lift sm:block lg:-left-10"
      >
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-success-soft text-success">
            <BadgeCheck className="size-4" />
          </span>
          <div>
            <p className="font-display text-lg font-bold text-foreground">100%</p>
            <p className="text-xs text-muted-foreground">
              Human-curated listings
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-2 top-16 hidden rounded-2xl border border-border bg-elevated p-3.5 shadow-lift md:block lg:-right-10"
      >
        <p className="text-xs text-muted-foreground">Ranking method</p>
          <p className="font-display text-lg font-bold text-foreground">
          {rankingFactors.length} factors, published
        </p>
        <div className="mt-2 flex gap-0.5">
          {[40, 62, 55, 78, 92].map((height, index) => (
            <span
              key={index}
              style={{ height: `${height / 4}px` }}
              className="w-1.5 rounded-full bg-accent"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
