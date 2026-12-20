import { Quote, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { testimonials, type Testimonial } from "@/lib/data/testimonials";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={cn(
            "size-3.5",
            index < rating
              ? "fill-accent text-accent"
              : "fill-muted text-muted-foreground/30",
          )}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure
      className={cn(
        "group relative flex flex-col gap-4 rounded-2xl border border-border bg-elevated p-6 transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-card sm:rounded-3xl",
        testimonial.featured && "bg-surface",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(100%_70%_at_100%_0%,color-mix(in_oklab,var(--accent)_10%,transparent),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:rounded-3xl"
      />

      <div className="relative flex items-center justify-between">
        <Stars rating={testimonial.rating} />
        <Quote className="size-5 text-border-strong" />
      </div>

      <blockquote className="relative text-base leading-relaxed text-foreground">
        “{testimonial.quote}”
      </blockquote>

      <figcaption className="relative mt-auto flex items-center gap-3 border-t border-border pt-4">
        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-bold text-white",
            testimonial.accent,
          )}
          aria-hidden
        >
          {testimonial.initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-foreground">
            {testimonial.name}
          </span>
          <span className="block truncate text-xs text-muted-foreground">
            {testimonial.role}, {testimonial.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <Section id="testimonials" className="relative overflow-hidden bg-surface">
      <Container size="wide">
        <SectionHeading
          title="Teams that hired their design partner here"
          description="Founders, product leaders, and design studios on what changed when they used Digital Product Design Agencies to find each other."
        />

        <Stagger
          stagger={0.05}
          className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5"
        >
          {testimonials.map((testimonial) => (
            <StaggerItem
              key={testimonial.name}
              className="mb-4 break-inside-avoid lg:mb-5"
            >
              <TestimonialCard testimonial={testimonial} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
