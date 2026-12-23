"use client";

import { ArrowRight, Loader2 } from "lucide-react";

import { EnquiryFallback, Honeypot, useEnquiry } from "@/components/enquiry";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const { status, values, onSubmit } = useEnquiry("newsletter");

  if (status === "sent") {
    return (
      <p role="status" className="mt-3 text-xs text-muted-foreground">
        Thanks. We’ve received your sign-up for{" "}
        <span className="font-medium text-foreground">{values.email}</span>.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative mt-3 flex flex-col gap-3">
      <Honeypot />
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Work email
        </label>
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="sm:flex-1"
        />
        <Button
          type="submit"
          size="md"
          aria-disabled={status === "sending"}
          className="shrink-0"
        >
          Subscribe
          {status === "sending" ? <Loader2 className="animate-spin" /> : <ArrowRight />}
        </Button>
      </div>
      {status === "error" ? <EnquiryFallback kind="newsletter" values={values} /> : null}
    </form>
  );
}
