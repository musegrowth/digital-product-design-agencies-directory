"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "group rounded-2xl border border-border bg-elevated px-5 transition-colors duration-200 data-[state=open]:border-border-strong data-[state=open]:bg-surface sm:px-6",
        className,
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "flex flex-1 items-center justify-between gap-4 py-5 text-left text-base font-medium text-foreground transition-colors hover:text-foreground/80",
          className,
        )}
        {...props}
      >
        {children}
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-[rotate,background-color,border-color,color] duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:border-transparent group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground">
          <Plus className="size-4" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    // Always mounted so the height transition can reverse mid-flight; `invisible`
    // takes the closed panel out of the tab order and the accessibility tree.
    <AccordionPrimitive.Content
      forceMount
      {...props}
      hidden={false}
      className="grid transition-[grid-template-rows,opacity,visibility] duration-[250ms] data-[state=closed]:invisible data-[state=closed]:grid-rows-[0fr] data-[state=closed]:opacity-0 data-[state=closed]:duration-150 data-[state=open]:grid-rows-[1fr]"
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={cn(
            "max-w-[60ch] pb-6 pr-10 text-base leading-relaxed text-muted-foreground",
            className,
          )}
        >
          {children}
        </div>
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
