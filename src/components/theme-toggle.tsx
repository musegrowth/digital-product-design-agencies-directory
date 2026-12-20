"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => setMounted(true), []);

  // The server can't know the OS setting, so read it only after mount;
  // otherwise the first client render differs and hydration fails.
  const reduce = mounted && prefersReduced;

  const isDark = mounted && resolvedTheme === "dark";
  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, scale: 0.25, filter: "blur(4px)" };
  const shown = reduce
    ? { opacity: 1 }
    : { opacity: 1, scale: 1, filter: "blur(0px)" };

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background/70 text-muted-foreground transition-colors duration-150 after:absolute after:-inset-1 hover:border-border-strong hover:text-foreground",
        className,
      )}
    >
      {/* Motion runs in JS, so next-themes' disableTransitionOnChange can't cancel it. */}
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={isDark ? "moon" : "sun"}
          className="inline-flex"
          initial={hidden}
          animate={shown}
          exit={hidden}
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
        >
          {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
