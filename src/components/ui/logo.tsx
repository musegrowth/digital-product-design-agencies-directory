import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/data/site";

export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} home page`}
      className={cn(
        "group inline-flex items-center gap-2 font-display text-lg font-bold text-foreground",
        className,
      )}
    >
      <span className="relative grid size-7 place-items-center rounded-[0.55rem] bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
        <span className="grid grid-cols-2 gap-[3px]">
          <span className="size-[5px] rounded-full bg-current" />
          <span className="size-[5px] rounded-full bg-cta" />
          <span className="size-[5px] rounded-full bg-cta" />
          <span className="size-[5px] rounded-full bg-current" />
        </span>
      </span>
      <span className="leading-tight">
        {siteConfig.name}
        <span className="text-cta">.</span>
      </span>
    </Link>
  );
}
