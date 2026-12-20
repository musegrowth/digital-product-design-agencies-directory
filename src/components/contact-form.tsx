"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { siteConfig } from "@/lib/data/site";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";

const topics = [
  "Enterprise plan enquiry",
  "Agency listing application",
  "Correction to a listing",
  "Press or research",
  "Something else",
];

export function ContactForm() {
  const [status, setStatus] = React.useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      // Wire this to your API route or CRM. Simulated here for the front end;
      // throw (or reject) on a failed request to show the error message.
      await new Promise((resolve) => window.setTimeout(resolve, 900));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-elevated p-6 shadow-soft sm:rounded-3xl sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center py-10 text-center"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-success-soft text-success">
              <CheckCircle2 className="size-7" />
            </span>
            <h2
              ref={(node) => node?.focus()}
              tabIndex={-1}
              className="mt-6 text-lg font-semibold text-foreground outline-none"
            >
              Message sent
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              We reply to every message within one business day, and answer
              questions about our ranking method in full, in writing.
            </p>
            <Button
              size="md"
              variant="outline"
              onClick={() => setStatus("idle")}
              className="mt-6"
            >
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onSubmit={onSubmit}
            className="flex flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-foreground"
                >
                  Full name
                </label>
                <Input id="contact-name" name="name" autoComplete="name" required placeholder="Jane Whitfield" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-foreground"
                >
                  Work email
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  placeholder="jane@company.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-topic"
                className="text-xs font-medium text-foreground"
              >
                What’s this about?
              </label>
              <Select id="contact-topic" name="topic" required defaultValue="">
                <option value="" disabled>
                  Select a topic…
                </option>
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-foreground"
              >
                Message
              </label>
              <Textarea
                id="contact-message"
                name="message"
                required
                placeholder="Tell us what you need…"
              />
            </div>

            {status === "error" ? (
              <p
                role="alert"
                className="rounded-2xl border border-danger/30 bg-danger/10 p-4 text-sm leading-relaxed text-foreground"
              >
                Message not sent. Check your connection and try again, or email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium underline underline-offset-2"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            ) : null}

            <Button
              type="submit"
              size="lg"
              aria-disabled={status === "sending"}
              className="self-start"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="animate-spin" />
                  Sending message…
                </>
              ) : (
                <>
                  <Send />
                  Send message
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
