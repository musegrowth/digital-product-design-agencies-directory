"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { mainNav } from "@/lib/data/site";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Desktop dropdowns: Escape closes the open menu and returns focus to its trigger.
  React.useEffect(() => {
    if (!openMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const trigger = document.querySelector<HTMLButtonElement>(
        `[data-menu-trigger="${CSS.escape(openMenu)}"]`,
      );
      setOpenMenu(null);
      if (trigger && trigger.parentElement?.contains(document.activeElement)) {
        trigger.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu]);

  const overHero = pathname === "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const openWithDelay = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };

  const closeWithDelay = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className={cn(
          "relative mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-3 rounded-lg border px-3 transition-[background-color,border-color,box-shadow] duration-300 sm:h-16 sm:px-4",
          scrolled
            ? "border-border bg-background/72 shadow-card backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
            : overHero
              ? // Over the violet home hero the bar is solid, so links stay readable.
                "border-transparent bg-background shadow-card"
              : "border-transparent bg-transparent",
        )}
      >
        <div className="flex items-center gap-2 pl-1">
          <Logo />
        </div>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 xl:flex">
          {mainNav.map((group) => {
            const hasChildren = Boolean(group.items?.length);
            const active = group.href ? isActive(group.href) : false;

            if (!hasChildren && group.href) {
              return (
                <li key={group.label}>
                  <Link
                    href={group.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition-colors",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {group.label}
                    <span
                      className={cn(
                        "absolute inset-x-3.5 bottom-1.5 h-px origin-left bg-foreground transition-transform duration-300",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            }

            return (
              <li
                key={group.label}
                className="relative"
                onMouseEnter={() => openWithDelay(group.label)}
                onMouseLeave={closeWithDelay}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setOpenMenu(null);
                  }
                }}
              >
                <button
                  type="button"
                  data-menu-trigger={group.label}
                  aria-expanded={openMenu === group.label}
                  onClick={() =>
                    setOpenMenu((current) =>
                      current === group.label ? null : group.label,
                    )
                  }
                  className={cn(
                    "group inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors",
                    openMenu === group.label
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {group.label}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-300",
                      openMenu === group.label && "rotate-180",
                    )}
                  />
                </button>

                <AnimatePresence>
                  {openMenu === group.label ? (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full w-72 -translate-x-1/2 origin-top pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-border bg-elevated/95 p-1.5 shadow-lift backdrop-blur-xl">
                        {group.items?.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isActive(item.href) ? "page" : undefined}
                            className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface"
                          >
                            <span className="text-sm font-medium text-foreground">
                              {item.label}
                            </span>
                            {item.description ? (
                              <span className="text-xs text-muted-foreground">
                                {item.description}
                              </span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 xl:flex">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm" className="px-3">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/submit-project">Submit a project</Link>
          </Button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="relative grid size-9 place-items-center rounded-full border border-border bg-background/70 text-foreground transition-colors duration-150 after:absolute after:-inset-1 hover:bg-surface"
              >
                <Menu className="size-4" />
              </button>
            </Dialog.Trigger>

            {/* Radix traps focus, restores it to the trigger, closes on Escape,
                locks scroll, and hides the page behind from assistive tech. */}
            <AnimatePresence>
              {mobileOpen ? (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm xl:hidden"
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild forceMount aria-describedby={undefined}>
                    <motion.div
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="fixed inset-x-3 top-3 z-50 max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-3xl border border-border bg-elevated p-4 shadow-lift sm:inset-x-5 xl:hidden"
                    >
                      <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                      <div className="flex items-center justify-between pb-2">
                        <Logo />
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            aria-label="Close menu"
                            className="relative grid size-9 place-items-center rounded-full border border-border text-foreground transition-colors duration-150 after:absolute after:-inset-1 hover:bg-surface"
                          >
                            <X className="size-4" />
                          </button>
                        </Dialog.Close>
                      </div>

                      <ul className="flex flex-col gap-1 border-t border-border pt-3">
                        {mainNav.map((group) =>
                          group.items?.length ? (
                            <li key={group.label} className="py-1">
                              <p className="text-overline px-3 py-2 text-muted-foreground">
                                {group.label}
                              </p>
                              <div className="flex flex-col">
                                {group.items.map((item) => (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={isActive(item.href) ? "page" : undefined}
                                    className="rounded-xl px-3 py-2.5 text-base text-foreground transition-colors hover:bg-surface"
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </li>
                          ) : (
                            <li key={group.label}>
                              <Link
                                href={group.href ?? "/"}
                                aria-current={
                                  group.href && isActive(group.href) ? "page" : undefined
                                }
                                className={cn(
                                  "block rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-surface",
                                  group.href && isActive(group.href) && "bg-surface",
                                )}
                              >
                                {group.label}
                              </Link>
                            </li>
                          ),
                        )}
                      </ul>

                      <div className="sticky bottom-0 -mx-4 -mb-4 mt-4 flex flex-col gap-2 border-t border-border bg-elevated px-4 pb-4 pt-4">
                        <Button asChild variant="outline" size="lg">
                          <Link href="/login">Sign in</Link>
                        </Button>
                        <Button asChild size="lg">
                          <Link href="/submit-project">Submit a project</Link>
                        </Button>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              ) : null}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
