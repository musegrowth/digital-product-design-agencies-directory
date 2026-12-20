import Link from "next/link";
import { Mail } from "lucide-react";

import { footerNav, siteConfig } from "@/lib/data/site";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <Container size="wide" className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2fr)]">
          {/* Brand + newsletter */}
          <div className="flex flex-col gap-6">
            <Logo />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              The curated directory of digital product design agencies, ranked on
              portfolio quality, verified client evidence, and a public method.
            </p>

            <div className="max-w-sm">
              <p className="text-sm font-medium text-foreground">
                Monthly design-hiring brief
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                New rankings, verification updates, and design pricing
                benchmarks. No spam.
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {footerNav.map((column) => (
              <div key={column.title} className="flex flex-col gap-4">
                <h3 className="text-overline text-foreground">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.href}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email us"
              className="grid size-9 place-items-center rounded-full border border-border bg-background text-muted-foreground transition duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:text-foreground"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
