import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { categories, type Category } from "@/lib/data/categories";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function CategoryCard({
  category,
  href,
  className,
}: {
  category: Category;
  /** Defaults to the category ranking page. */
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href ?? `/categories/${category.slug}`}
      className={cn(
        "group flex h-full items-center gap-3.5 rounded-2xl border border-border bg-elevated p-4 transition-[border-color,box-shadow] duration-150 hover:border-border-strong hover:shadow-card",
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface text-foreground transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent-soft group-hover:text-accent-soft-foreground">
        <category.icon className="size-[1.125rem]" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground">
          {category.name}
        </span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {category.agencies > 0
            ? `${category.agencies} vetted ${category.agencies === 1 ? "agency" : "agencies"}`
            : "Ranking in progress"}
        </span>
      </span>

      <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-foreground" />
    </Link>
  );
}

export function CategoriesGrid({ limit = 18 }: { limit?: number }) {
  const shown = categories.slice(0, limit);

  return (
    <Section id="categories" className="bg-background">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            title="Find design agencies by specialism"
            description="Go straight to the studios that specialise in what you need, from UX strategy and SaaS product design to brand identity and websites."
          />

          <Button asChild variant="outline" size="md" className="shrink-0">
            <Link href="/categories">
              View all {categories.length} specialisms
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <Stagger
          stagger={0.03}
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {shown.map((category) => (
            <StaggerItem key={category.slug}>
              <CategoryCard category={category} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
