"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import type { ProjectAsset } from "@/lib/project-types";
import { cn } from "@/lib/utils";

export function ProjectGallery({ screenshots, title, eyebrow = "Product views", heading = "A closer look" }: { screenshots: ProjectAsset[]; title: string; eyebrow?: string; heading?: string }) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const image = screenshots[selected];
  const count = screenshots.length;
  const step = (delta: number) => setSelected((index) => (index + delta + count) % count);

  useEffect(() => {
    if (!expanded) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
      if (event.key === "ArrowRight") setSelected((index) => (index + 1) % count);
      if (event.key === "ArrowLeft") setSelected((index) => (index - 1 + count) % count);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", onKeyDown); };
  }, [expanded, count]);

  if (!screenshots.length) return null;

  return <Section spacing="compact" className="pb-24 sm:pb-32"><Container size="content">
    <p className="type-eyebrow">{eyebrow}</p><h2 className="type-heading mt-3 text-balance">{heading}</h2>
    <div className="mt-8">
      <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted shadow-soft">
        <Media asset={image} sizes="(min-width: 1200px) 72rem, 100vw" autoPlay={!prefersReducedMotion} />
        <button type="button" onClick={() => setExpanded(true)} aria-label={`Expand ${image.alt}`} className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background/80 text-foreground shadow-soft backdrop-blur transition-opacity focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent group-hover:opacity-100 [@media(hover:hover)]:opacity-0"><Expand className="size-4" aria-hidden="true" /></button>
      </div>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-1" aria-label={`${title} gallery thumbnails`}>
        {screenshots.map((screenshot, index) => <button key={screenshot.src} type="button" onClick={() => setSelected(index)} aria-label={`Show image ${index + 1}: ${screenshot.alt}`} aria-pressed={selected === index} className={cn("relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border bg-muted transition-[border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent", selected === index ? "border-accent shadow-soft" : "border-border opacity-70 hover:opacity-100")}><Image src={screenshot.src} alt="" fill sizes="7rem" className="object-cover" />{screenshot.video ? <span className="absolute inset-0 flex items-center justify-center"><span className="inline-flex size-7 items-center justify-center rounded-full bg-background/85 text-foreground shadow-soft"><Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" /></span></span> : null}</button>)}
      </div>
    </div>
    {typeof document !== "undefined" ? createPortal(<AnimatePresence>{expanded ? <motion.div role="dialog" aria-modal="true" aria-label={`${title} expanded image`} className="fixed inset-0 z-modal flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}><button type="button" aria-label="Close expanded image" className="absolute inset-0 cursor-default" onClick={() => setExpanded(false)} /><motion.div className="relative z-10 h-auto max-h-full w-full max-w-6xl overflow-hidden rounded-xl border border-border bg-background shadow-elevated" initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}><div className="relative aspect-[16/10]"><Media asset={image} sizes="100vw" autoPlay={!prefersReducedMotion} /></div><button ref={closeButtonRef} type="button" aria-label="Close expanded image" onClick={() => setExpanded(false)} className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-lg bg-background/90 text-foreground shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><X className="size-5" aria-hidden="true" /></button>{count > 1 ? <><button type="button" aria-label="Previous image" onClick={() => step(-1)} className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-lg bg-background/90 text-foreground shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><ChevronLeft className="size-5" aria-hidden="true" /></button><button type="button" aria-label="Next image" onClick={() => step(1)} className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-lg bg-background/90 text-foreground shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><ChevronRight className="size-5" aria-hidden="true" /></button><p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-background/90 px-2.5 py-1 font-mono text-xs text-muted-foreground">{selected + 1} / {count}</p></> : null}</motion.div></motion.div> : null}</AnimatePresence>, document.body) : null}
  </Container></Section>;
}

function Media({ asset, sizes, autoPlay }: { asset: ProjectAsset; sizes: string; autoPlay: boolean }) {
  if (asset.video) {
    return <video key={asset.video} src={asset.video} poster={asset.src} aria-label={asset.alt} autoPlay={autoPlay} muted loop playsInline controls preload="metadata" className="absolute inset-0 size-full object-contain" />;
  }
  return <Image key={asset.src} src={asset.src} alt={asset.alt} fill sizes={sizes} className="object-contain" />;
}
