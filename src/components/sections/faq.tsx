import Link from "next/link";
import { MessageSquare } from "lucide-react";

import { faqs } from "@/lib/data/marketing";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function FAQ({
  items = faqs,
  title = "Questions teams ask before hiring a design agency",
  description = "If something isn’t covered here, write to us and an editor will answer.",
  className,
}: {
  items?: { question: string; answer: string }[];
  title?: string;
  description?: string;
  className?: string;
}) {
  if (!items.length) return null;

  return (
    <Section id="faq" className={className ?? "bg-background"}>
      <Container>
        <SectionHeading
          title={title}
          description={description}
        />

        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {items.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-7 text-center sm:rounded-3xl"
        >
          <span className="grid size-11 place-items-center rounded-xl bg-background text-foreground">
            <MessageSquare className="size-5" />
          </span>
          <div>
            <p className="text-base font-semibold text-foreground">
              Still evaluating us?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Send us your questions and we’ll answer them in full, in writing.
            </p>
          </div>
          <Button asChild size="md">
            <Link href="/contact">Contact our team</Link>
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
