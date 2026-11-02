"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import type { ProjectAsset } from "@/lib/project-types";
import { cn } from "@/lib/utils";

export function ProjectGallery({ screenshots, title }: { screenshots: ProjectAsset[]; title: string }) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const image = screenshots[selected];

  useEffect(() => {
    if (!expanded) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setExpanded(false); };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", onKeyDown); };
  }, [expanded]);

  if (!screenshots.length) return null;

  return <Section spacing="compact" className="pb-24 sm:pb-32"><Container size="content">
    <p className="type-eyebrow">Product views</p><h2 className="type-heading mt-3 text-balance">A closer look</h2>
    <div className="mt-8">
      <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted shadow-soft">
        <Image key={image.src} src={image.src} alt={image.alt} fill sizes="(min-width: 1200px) 72rem, 100vw" className="object-cover" />
        <button type="button" onClick={() => setExpanded(true)} aria-label={`Expand ${image.alt}`} className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background/80 text-foreground opacity-0 shadow-soft backdrop-blur transition-opacity focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent group-hover:opacity-100"><Expand className="size-4" aria-hidden="true" /></button>
      </div>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-1" aria-label={`${title} gallery thumbnails`}>
        {screenshots.map((screenshot, index) => <button key={screenshot.src} type="button" onClick={() => setSelected(index)} aria-label={`Show image ${index + 1}: ${screenshot.alt}`} aria-pressed={selected === index} className={cn("relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border bg-muted transition-[border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent", selected === index ? "border-accent shadow-soft" : "border-border opacity-70 hover:opacity-100")}><Image src={screenshot.src} alt="" fill sizes="7rem" className="object-cover" /></button>)}
      </div>
    </div>
    <AnimatePresence>{expanded ? <motion.div role="dialog" aria-modal="true" aria-label={`${title} expanded image`} className="fixed inset-0 z-modal flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}><button type="button" aria-label="Close expanded image" className="absolute inset-0 cursor-default" onClick={() => setExpanded(false)} /><motion.div className="relative z-10 h-auto max-h-full w-full max-w-6xl overflow-hidden rounded-xl border border-border bg-background shadow-elevated" initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}><div className="relative aspect-[16/10]"><Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain" /></div><button ref={closeButtonRef} type="button" aria-label="Close expanded image" onClick={() => setExpanded(false)} className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-lg bg-background/90 text-foreground shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><X className="size-5" aria-hidden="true" /></button></motion.div></motion.div> : null}</AnimatePresence>
  </Container></Section>;
}
