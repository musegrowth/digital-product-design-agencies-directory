"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [subscribed, setSubscribed] = React.useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    // Wire this to your newsletter provider. Simulated here for the front end.
    setSubscribed(email);
  };

  if (subscribed) {
    return (
      <p role="status" className="mt-3 text-xs text-muted-foreground">
        Subscribed. We’ll send the next update to{" "}
        <span className="font-medium text-foreground">{subscribed}</span>.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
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
      <Button type="submit" size="md" className="shrink-0">
        Subscribe
        <ArrowRight />
      </Button>
    </form>
  );
}
