import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: Crumb[];
  actions?: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  children,
  align = "left",
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border pb-14 pt-28 sm:pb-16 sm:pt-36",
        className,
      )}
    >
      <Container size="wide">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
              {breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-foreground"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground">{crumb.label}</span>
                  )}
                  {index < breadcrumbs.length - 1 ? (
                    <ChevronRight className="size-3" />
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div
          className={cn(
            "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between",
            align === "center" && "items-center text-center lg:flex-col lg:items-center",
          )}
        >
          <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>

            <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-display lg:text-6xl">
              {title}
            </h1>

            {description ? (
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>

          {actions ? (
            <div className="flex shrink-0 flex-wrap gap-3">
              {actions}
            </div>
          ) : null}
        </div>

        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
    </section>
  );
}
