"use client";

import { ArrowUpRight, Code2, Mail, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/tag";
import { easing } from "@/constants/design-tokens";
import { motionVariants } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

const technologies = ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Tailwind CSS"];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const enter = prefersReducedMotion ? "visible" : "hidden";

  return (
    <Section id="about" aria-labelledby="hero-heading" spacing="generous" className="flex min-h-[calc(100svh-5rem)] items-center overflow-hidden pt-12 sm:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute left-[15%] top-[10%] h-72 w-72 rounded-full bg-accent/[0.07] blur-3xl" />
      <Container size="wide" className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.04fr)_minmax(25rem,0.96fr)] lg:gap-16 xl:gap-24">
          <motion.div initial={enter} animate="visible" variants={motionVariants.stagger} className="relative z-10 max-w-2xl">
            <motion.div variants={motionVariants.fadeUp}>
              <Badge className="gap-1.5 px-3 py-1.5"><Sparkles className="size-3.5" aria-hidden="true" /> Available for select work</Badge>
            </motion.div>

            <motion.h1 id="hero-heading" variants={motionVariants.fadeUp} className="type-display mt-7 max-w-[12ch] text-balance text-foreground sm:max-w-[13ch] xl:text-8xl">
              Building <em className="text-accent">thoughtful</em> digital experiences.
            </motion.h1>
            <motion.p variants={motionVariants.fadeUp} className="type-body mt-6 max-w-xl text-pretty sm:text-lg">
              A full-stack developer creating reliable, scalable applications where clear engineering and considered design move together.
            </motion.p>

            <motion.div variants={motionVariants.fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#work" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-base font-medium text-accent-foreground shadow-soft transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                View projects <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-background/60 px-5 text-base font-medium text-foreground transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 hover:bg-muted hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                Contact me <Mail className="size-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div variants={motionVariants.fadeUp} className="mt-10">
              <p className="type-label mb-3">Selected toolkit</p>
              <motion.ul variants={motionVariants.stagger} initial={enter} animate="visible" className="flex flex-wrap gap-2" aria-label="Technology highlights">
                {technologies.map((technology) => <motion.li key={technology} variants={motionVariants.scaleIn}><Tag className="transition-[transform,box-shadow,border-color] duration-base ease-out-expo hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-soft-sm">{technology}</Tag></motion.li>)}
              </motion.ul>
            </motion.div>
          </motion.div>

          <HeroVisual reducedMotion={Boolean(prefersReducedMotion)} />
        </div>
      </Container>
    </Section>
  );
}

function HeroVisual({ reducedMotion }: { reducedMotion: boolean }) {
  const floatTransition = { duration: 6, repeat: Infinity, repeatType: "mirror" as const, ease: easing.outQuart };

  return (
    <motion.div
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 16 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.55, ease: easing.outExpo, delay: reducedMotion ? 0 : 0.15 }}
      className="relative mx-auto w-full max-w-xl lg:mx-0"
    >
      <div className="absolute inset-x-8 bottom-6 top-12 rounded-[2rem] bg-accent/[0.09] blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/75 p-3 shadow-elevated backdrop-blur-xl sm:p-4">
        <div className="absolute inset-0 bg-[linear-gradient(125deg,transparent_5%,hsl(var(--accent)/0.055),transparent_44%)]" />
        <div className="relative rounded-xl border border-border/80 bg-background/70 p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex gap-1.5"><span className="size-2 rounded-full bg-destructive/70" /><span className="size-2 rounded-full bg-warning/70" /><span className="size-2 rounded-full bg-success/70" /></div>
            <span className="font-mono text-xs tracking-wide text-muted-foreground">SYSTEM / 01</span>
          </div>
          <div className="grid gap-4 py-5 sm:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-lg border border-border bg-card p-4 shadow-soft-sm">
              <div className="flex items-center justify-between"><Code2 className="size-4 text-accent" /><span className="font-mono text-xs text-muted-foreground">BUILD</span></div>
              <div className="mt-7 space-y-2"><div className="h-2 w-[85%] rounded-full bg-foreground/10" /><div className="h-2 w-[64%] rounded-full bg-foreground/10" /><div className="h-2 w-[76%] rounded-full bg-accent/30" /></div>
              <p className="mt-6 font-display text-lg">Intentional by default.</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/45 p-4">
              <p className="type-label">Reliability</p>
              <p className="mt-3 font-display text-4xl">99.9<span className="text-base text-accent">%</span></p>
              <div className="mt-6 h-16 rounded-md bg-[linear-gradient(135deg,hsl(var(--accent)/0.25),transparent_65%)]" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
            <div><p className="text-xs font-medium">Designed to endure</p><p className="mt-0.5 text-xs text-muted-foreground">Clarity at every layer</p></div>
            <span className="size-2 rounded-full bg-success shadow-[0_0_0.65rem_hsl(var(--success)/0.6)]" />
          </div>
        </div>
      </div>
      <motion.div animate={reducedMotion ? undefined : { y: [-4, 4] }} transition={reducedMotion ? undefined : floatTransition} className="absolute -bottom-5 -left-4 hidden rounded-xl border border-border/80 bg-background/85 px-4 py-3 shadow-soft backdrop-blur-md sm:block">
        <p className="type-label">Principle</p><p className="mt-1 text-sm font-medium">Thoughtful systems</p>
      </motion.div>
      <motion.div animate={reducedMotion ? undefined : { y: [4, -4] }} transition={reducedMotion ? undefined : { ...floatTransition, delay: 0.6 }} className="absolute -right-3 top-[16%] hidden rounded-xl border border-border/80 bg-card/90 px-3 py-2 shadow-soft backdrop-blur-md sm:block">
        <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-accent" /><span className="text-xs font-medium">In focus</span></div>
      </motion.div>
    </motion.div>
  );
}
