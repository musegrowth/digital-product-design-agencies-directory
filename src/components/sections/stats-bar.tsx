import { cn } from "@/lib/utils";
import { stats } from "@/lib/data/site";
import { Container } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function StatsBar() {
  return (
    <section className="relative overflow-hidden bg-ink py-14 text-white sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_35%,transparent),transparent_65%)] blur-2xl"
      />

      <Container size="wide">
        <Stagger className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {stats.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="flex flex-col items-center text-center"
            >
              <span
                className={cn(
                  "font-display text-4xl font-bold tracking-display sm:text-6xl",
                  "highlight" in stat && stat.highlight
                    ? "text-ink-accent"
                    : "text-white",
                )}
              >
                {stat.value}
              </span>
              <span className="mt-2 text-sm font-medium text-white/75">
                {stat.label}
              </span>
              <span className="mt-1 text-xs text-white/70">{stat.hint}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
