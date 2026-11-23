"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Tag } from "@/components/ui/tag";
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

          <FeaturedProject reducedMotion={prefersReducedMotion} />
        </div>
      </Container>
    </Section>
  );
}

function FeaturedProject({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: easing.outExpo, delay: reducedMotion ? 0 : 0.2 }}
      className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none"
    >
      <Link href="/projects/hamilton-textiles" aria-label="Featured project: Hamilton Textiles, an online fabric shop and owner app. Read the case study." className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background">
        <div className="relative pb-8 pr-10 sm:pb-12 sm:pr-16">
          {/* Customer storefront */}
          <BrowserFrame
            url="hamilton-textiles.com"
            src="/projects/hamilton-textiles/storefront-home.png"
            aspect="aspect-[16/9]"
            priority
            className="relative transition-transform duration-slow ease-out-expo group-hover:-translate-y-1"
          />
          {/* Owner app on a phone */}
          <PhoneFrame
            src="/projects/hamilton-textiles/admin-dashboard.png"
            className="absolute bottom-0 right-0 w-[24%] rotate-[3deg] transition-transform duration-slow ease-out-expo group-hover:-translate-y-2 group-hover:rotate-[5deg]"
          />
        </div>

        <div className="mt-6 flex items-end justify-between gap-6 border-t border-border pt-5">
          <div>
            <p className="type-eyebrow">Featured · Launching soon</p>
            <p className="type-title mt-2">Hamilton Textiles</p>
            <p className="type-caption mt-1 max-w-sm">A bilingual fabric shop selling by the metre, plus the app its owner runs it from.</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
            Case study <ArrowRight className="size-4 transition-transform duration-base group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function PhoneFrame({ src, className }: { src: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`rounded-[1.4rem] border border-border bg-[#1c2420] p-[5px] shadow-elevated ${className ?? ""}`}>
      <div className="relative aspect-[390/815] overflow-hidden rounded-[1.1rem]">
        <Image src={src} alt="" fill sizes="(min-width: 1024px) 12vw, 25vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

function BrowserFrame({ url, src, className, priority, aspect = "aspect-[1900/866]" }: { url: string; src: string; className?: string; priority?: boolean; aspect?: string }) {
  return (
    <div aria-hidden="true" className={`overflow-hidden rounded-xl border border-border bg-card shadow-elevated ${className ?? ""}`}>
      <div className="flex items-center gap-3 border-b border-border bg-muted/70 px-3 py-2">
        <div className="flex gap-1.5"><span className="size-2 rounded-full bg-foreground/15" /><span className="size-2 rounded-full bg-foreground/15" /><span className="size-2 rounded-full bg-foreground/15" /></div>
        <span className="truncate rounded-md bg-background/60 px-2.5 py-0.5 font-mono text-[0.65rem] text-muted-foreground">{url}</span>
      </div>
      <div className={`relative ${aspect}`}>
        <Image src={src} alt="" fill priority={priority} sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top brightness-[0.9]" />
      </div>
    </div>
  );
}
