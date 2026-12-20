"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { trustSignals } from "@/lib/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroSearch, type HeroSearchItem } from "@/components/sections/hero-search";

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
};

export function Hero({ searchItems }: { searchItems: HeroSearchItem[] }) {
  return (
    <section className="relative isolate z-10 bg-ink pb-16 pt-32 text-white sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-48">

      <Container size="wide">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          <motion.h1
            variants={item}
            className="max-w-4xl text-balance text-4xl font-bold leading-[1.1] tracking-display sm:text-6xl"
          >
            Find the top{" "}
            <span className="relative inline-block">
              <span>digital product</span>
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                fill="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-cta"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M2 8.5C60 3.5 140 2 298 6"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
                />
              </svg>
            </span>{" "}
            design agencies
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg"
          >
            Compare product, web, and mobile design partners on portfolio
            quality, verified client evidence, and a ranking method you can
            read in full. Shortlist the studios that fit your brief.
          </motion.p>

          <motion.div variants={item} className="relative z-20 mt-9 flex w-full justify-center">
            <HeroSearch items={searchItems} />
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
          >
            <div className="group relative w-full sm:w-auto">
              <Button
                asChild
                variant="outline-light"
                size="lg"
                className="relative w-full sm:w-auto"
              >
                <Link href="/categories/ui-ux-design">
                  Browse top agencies
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            <Button
              asChild
              variant="outline-light"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Link href="/how-we-rank">
                Our Methodology
              </Link>
            </Button>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {trustSignals.map((signal) => (
              <li
                key={signal}
                className="flex items-center gap-2 text-sm text-white/90"
              >
                <CheckCircle2 className="size-4 text-white" />
                {signal}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </Container>
    </section>
  );
}
