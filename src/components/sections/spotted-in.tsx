import { Container, Section } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

/** Platforms and publications our research draws on. Names only: no third-party logos. */
const SOURCES = [
  "Clutch",
  "Awwwards",
  "Dribbble",
  "Behance",
  "Nielsen Norman",
  "UX Collective",
  "It’s Nice That",
  "Fast Company",
  "App Store / Play",
  "Google Maps",
] as const;

export function SpottedIn() {
  return (
    <Section id="spotted-in" aria-labelledby="spotted-in-heading" className="bg-background">
      <Container size="wide">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="spotted-in-heading"
            className="text-overline font-semibold uppercase text-muted-foreground"
          >
            Spotted in
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Our research draws from the following platforms and publications.
          </p>
        </div>

        <Stagger
          stagger={0.04}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
        >
          {SOURCES.map((source) => (
            <StaggerItem key={source}>
              <div className="grid h-14 place-items-center rounded-xl border border-border bg-elevated px-4 text-center text-sm font-semibold text-foreground shadow-soft transition-[border-color,color] duration-150 hover:border-accent/40 hover:text-accent">
                {source}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
