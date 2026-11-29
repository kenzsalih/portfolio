"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Tag } from "@/components/ui/tag";
import { HeroCardDeck } from "@/components/sections/hero-card-deck";
import { TypedRole } from "@/components/sections/typed-role";
import { easing } from "@/constants/design-tokens";
import { motionVariants } from "@/components/shared/motion";

const roles = ["full-stack developer", "ERP & ops engineer", "mobile app developer"] as const;
const toolkit = ["TypeScript", "Next.js", "React Native", "PostgreSQL", "Python", "scikit-learn"];

export function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const enter = prefersReducedMotion ? "visible" : "hidden";

  return (
    <Section id="intro" aria-labelledby="hero-heading" spacing="generous" className="flex min-h-[calc(100svh-5rem)] items-center overflow-hidden pt-12 sm:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute left-[12%] top-[12%] h-72 w-72 rounded-full bg-accent/[0.06] blur-3xl" />
      <Container size="wide" className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-20">
          <motion.div initial={enter} animate="visible" variants={motionVariants.stagger} className="relative z-10 max-w-2xl">
            <motion.p variants={motionVariants.fadeUp} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="relative flex size-2">
                {prefersReducedMotion ? null : <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/60" />}
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              Open to full-time roles &amp; freelance work
            </motion.p>

            <motion.h1 id="hero-heading" variants={motionVariants.fadeUp} className="type-display mt-8 text-foreground [container-type:inline-size] xl:text-8xl">
              <span className="sr-only">Kenz Salih: full-stack developer, ERP &amp; ops engineer, and mobile app developer.</span>
              <span aria-hidden="true" className="block">Kenz Salih,</span>
              <span className="mt-3 block min-h-[1.2em] font-role text-[min(0.6em,7.6cqi)] leading-[1.2] tracking-[-0.03em] text-accent">
                <TypedRole roles={roles} reducedMotion={prefersReducedMotion} />
              </span>
            </motion.h1>

            <motion.p variants={motionVariants.fadeUp} className="type-body mt-6 max-w-xl text-pretty sm:text-lg">
              I design and build web platforms, business systems and mobile apps for real businesses, handling everything from the database to the interface.
            </motion.p>

            <motion.div variants={motionVariants.fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#work" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-base font-medium text-accent-foreground shadow-soft transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                See my work <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-background/60 px-5 text-base font-medium text-foreground transition-[transform,background-color,border-color] duration-base ease-out-expo hover:-translate-y-0.5 hover:border-accent/30 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                Get in touch <Mail className="size-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div variants={motionVariants.fadeUp} className="mt-10">
              <p className="type-label mb-3">Works with</p>
              <ul className="flex flex-wrap gap-2" aria-label="Technologies I work with">
                {toolkit.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: easing.outExpo, delay: prefersReducedMotion ? 0 : 0.25 }}
            className="relative"
          >
            <HeroCardDeck />
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
