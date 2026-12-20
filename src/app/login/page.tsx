import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Lock, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your Digital Product Design Agencies workspace to manage shortlists, briefs, and agency listings.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern mask-fade-b opacity-50" />
        <div className="absolute -top-32 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_65%)] blur-3xl" />
      </div>

      <Container size="narrow">
        <Reveal className="mx-auto flex w-full max-w-md flex-col">
          <div className="flex justify-center">
            <Logo />
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-elevated p-6 shadow-card sm:rounded-3xl sm:p-8">
            <h1 className="text-center text-3xl font-bold tracking-display">
              Welcome back
            </h1>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Sign in to manage shortlists, briefs, and listings.
            </p>

            <form className="mt-8 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-email"
                  className="text-xs font-medium text-foreground"
                >
                  Work email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    spellCheck={false}
                    required
                    placeholder="you@company.com"
                    className="pl-11"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="text-xs font-medium text-foreground"
                  >
                    Password
                  </label>
                  <Link
                    href="/contact"
                    className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="login-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    placeholder="••••••••"
                    className="pl-11"
                  />
                </div>
              </div>

              <Button type="submit" size="lg" className="mt-2 w-full">
                Sign in
                <ArrowRight />
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                or
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <Button variant="outline" size="lg" className="w-full">
              Continue with SAML SSO
            </Button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              New here?{" "}
              <Link
                href="/list-your-agency"
                className="font-medium text-foreground underline underline-offset-4"
              >
                List your agency
              </Link>{" "}
              or{" "}
              <Link
                href="/submit-project"
                className="font-medium text-foreground underline underline-offset-4"
              >
                submit a project
              </Link>
              .
            </p>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <BadgeCheck className="size-4 text-success" />
            SSO, SCIM, and audit logs available on enterprise plans
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
