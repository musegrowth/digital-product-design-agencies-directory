import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-medium transition-colors [&_svg]:shrink-0 [&_svg]:stroke-2",
  {
    variants: {
      variant: {
        default: "border-border bg-surface text-muted-foreground",
        accent:
          "border-accent/30 bg-accent-soft text-accent-soft-foreground",
        success:
          "border-success/25 bg-success-soft text-success dark:text-success",
        brand: "border-brand/25 bg-brand-soft text-brand",
        outline: "border-border-strong bg-transparent text-foreground",
        solid: "border-transparent bg-primary text-primary-foreground",
      },
      size: {
        sm: "px-2 py-0.5 text-xs [&_svg]:size-3",
        md: "px-2.5 py-1 text-xs [&_svg]:size-3.5",
        lg: "px-3.5 py-1.5 text-sm [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
