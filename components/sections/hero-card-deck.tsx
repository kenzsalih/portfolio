"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { easing } from "@/constants/design-tokens";
import { heroCards, type HeroCard, type HeroCardPhoto } from "@/constants/hero-cards";
import { cn } from "@/lib/utils";

/** How many cards are drawn in the pile (the top one plus the ones peeking out behind it). */
const VISIBLE = 3;
const SWIPE_DISTANCE = 90;
const SWIPE_VELOCITY = 500;

/** `dir` is which way the deck moved (next or previous); `fling` is which side the top card is thrown to. */
type Custom = { dir: 1 | -1; fling: 1 | -1; reduced: boolean };

/** Resting pose for the card `depth` places down the pile. */
const pose = (depth: number) => ({ y: depth * 14, scale: 1 - depth * 0.04, rotate: depth === 0 ? 0 : depth % 2 ? 6 : -5, opacity: depth < VISIBLE ? 1 : 0 });

const variants: Variants = {
  rest: (c: Custom & { depth: number }) => ({ ...pose(c.depth), x: 0, transition: c.reduced ? { duration: 0 } : { duration: 0.5, ease: easing.outExpo } }),
  enterBack: { ...pose(VISIBLE), x: 0 },
  enterFront: (c: Custom) => (c.reduced ? { ...pose(0), x: 0, opacity: 0 } : { x: -420, rotate: -16, y: 0, scale: 1, opacity: 0 }),
  flyOut: (c: Custom) => (c.reduced ? { opacity: 0, transition: { duration: 0 } } : { x: c.fling * 480, rotate: c.fling * 18, opacity: 0, zIndex: 10, transition: { duration: 0.42, ease: easing.outQuart } }),
  sinkBack: (c: Custom) => ({ ...pose(VISIBLE), transition: c.reduced ? { duration: 0 } : { duration: 0.3 } }),
};

export function HeroCardDeck() {
  const reduced = Boolean(useReducedMotion());
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [fling, setFling] = useState<1 | -1>(1);
  const [touched, setTouched] = useState(false);
  const count = heroCards.length;

  /** Move the deck. A swipe in either direction deals the next card; `throwTo` sets which side it flies off. */
  const step = useCallback((delta: 1 | -1, throwTo: 1 | -1 = 1) => {
    setDir(delta);
    setFling(throwTo);
    setTouched(true);
    setIndex((i) => (i + delta + count) % count);
  }, [count]);

  const visible = Array.from({ length: VISIBLE }, (_, depth) => heroCards[(index + depth) % count]);
  const current = heroCards[index];

  return (
    <div className="mx-auto w-full max-w-[22rem] sm:max-w-[25rem] lg:ml-auto lg:mr-4">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="About Kenz, in cards"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
          if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
        }}
        className="relative aspect-[4/5] rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-8 focus-visible:ring-offset-background"
      >
        <AnimatePresence initial={false} custom={{ dir, fling, reduced }}>
          {[...visible].reverse().map((card) => {
            const depth = visible.indexOf(card);
            return (
              <motion.div
                key={card.id}
                custom={{ dir, fling, reduced, depth }}
                variants={variants}
                initial={dir === -1 && depth === 0 ? "enterFront" : "enterBack"}
                animate="rest"
                exit={depth === 0 ? "flyOut" : "sinkBack"}
                style={{ zIndex: VISIBLE - depth }}
                className="absolute inset-0"
                aria-hidden={depth !== 0}
              >
                <DeckCard card={card} isTop={depth === 0} position={heroCards.indexOf(card) + 1} reduced={reduced} onSwipe={(throwTo) => step(1, throwTo)} hint={!touched} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3 sm:mt-10">
        <DeckButton label="Previous card" onClick={() => step(-1)}><ArrowLeft className="size-4" aria-hidden="true" /></DeckButton>
        <p className="min-w-[4.5rem] text-center font-mono text-xs tabular-nums text-muted-foreground" aria-live="polite">
          <span className="sr-only">Card {index + 1} of {count}: {current.eyebrow}. </span>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        </p>
        <DeckButton label="Next card" onClick={() => step(1)}><ArrowRight className="size-4" aria-hidden="true" /></DeckButton>
      </div>
    </div>
  );
}

function DeckCard({ card, isTop, position, reduced, onSwipe, hint }: { card: HeroCard; isTop: boolean; position: number; reduced: boolean; onSwipe: (dir: 1 | -1) => void; hint: boolean }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], reduced ? [0, 0] : [-14, 14]);
  const dragged = useRef(false);

  // A small nudge on first load, so it's obvious the card can be moved.
  useEffect(() => {
    if (!isTop || !hint || reduced) return;
    const controls = animate(x, [0, -26, 14, 0], { duration: 1.1, delay: 1.6, ease: "easeInOut" });
    return () => controls.stop();
  }, [hint, isTop, reduced, x]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = Math.abs(info.offset.x) > SWIPE_DISTANCE || Math.abs(info.velocity.x) > SWIPE_VELOCITY;
    if (swipe) onSwipe(info.offset.x > 0 ? 1 : -1);
    window.setTimeout(() => { dragged.current = false; }, 0);
  };

  const style = { "--tint": card.tint } as React.CSSProperties;

  return (
    <motion.article
      drag={isTop ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.85}
      dragConstraints={{ left: 0, right: 0 }}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={onDragEnd}
      onClickCapture={(event) => { if (dragged.current) { event.preventDefault(); event.stopPropagation(); } }}
      whileTap={isTop && !reduced ? { scale: 0.985 } : undefined}
      style={{ x, rotate, ...style }}
      className={cn(
        "relative flex h-full touch-pan-y select-none flex-col overflow-hidden rounded-[1.75rem] border p-6 shadow-elevated sm:p-7",
        "border-[hsl(var(--tint)/0.35)] bg-card [background-image:radial-gradient(110%_70%_at_0%_0%,hsl(var(--tint)/0.26),transparent_62%),radial-gradient(90%_60%_at_100%_100%,hsl(var(--tint)/0.12),transparent_70%)]",
        isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none",
      )}
    >
      {card.kind === "text" && card.photos?.length ? null : <span aria-hidden="true" className="pointer-events-none absolute right-5 top-3 font-display text-[9rem] leading-none text-[hsl(var(--tint)/0.13)] sm:text-[10.5rem]">{String(position).padStart(2, "0")}</span>}
      <div className="relative flex items-center justify-between gap-4">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[hsl(var(--tint))]">{card.eyebrow}</p>
      </div>

      {card.kind === "photo" ? <PhotoBody card={card} /> : <TextBody card={card} />}

      <div className="mt-auto flex items-end justify-between gap-4 pt-5">
        {card.link ? (
          <Link href={card.link.href} tabIndex={isTop ? 0 : -1} draggable={false} className="group/link inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-[hsl(var(--tint))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            {card.link.label}<ArrowUpRight className="size-4 transition-transform duration-base ease-out-expo group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" />
          </Link>
        ) : position === 1 ? <span className="text-xs text-muted-foreground">Swipe to start <span aria-hidden="true">→</span></span> : <span />}
        <span aria-hidden="true" className="size-2 rounded-full bg-[hsl(var(--tint))]" />
      </div>
    </motion.article>
  );
}

function TextBody({ card }: { card: Extract<HeroCard, { kind: "text" }> }) {
  const photos = card.photos ?? [];
  return <>
    {photos.length ? <div className="relative mt-4 min-h-0 flex-1">
      {photos.length === 1
        ? <Polaroid photo={photos[0]} className="absolute right-[4%] top-0 h-full rotate-[4deg]" />
        : <>
          <Polaroid photo={photos[0]} className="absolute left-[3%] top-[6%] h-[94%] -rotate-[7deg]" />
          <Polaroid photo={photos[1]} className="absolute right-[3%] top-0 h-[94%] rotate-[5deg]" />
        </>}
    </div> : null}
    <div className={photos.length ? "pt-5" : "mt-auto pt-6"}>
      <p className={cn("font-display leading-[1.08] tracking-[-0.01em] text-foreground text-balance", photos.length ? "text-[1.6rem] sm:text-[1.85rem]" : "text-[2rem] sm:text-[2.35rem]")}>{card.title}</p>
      <p className={cn("type-caption max-w-[32ch] text-pretty", photos.length ? "mt-2.5" : "mt-4")}>{card.body}</p>
    </div>
  </>;
}

/** A small tilted Polaroid. Height comes from the slot it sits in; width follows the 4:5 photo. */
function Polaroid({ photo, className }: { photo: HeroCardPhoto; className?: string }) {
  return <figure className={cn("flex aspect-[0.7] flex-col rounded-[3px] bg-[#efe9dd] p-[5%] pb-0 shadow-elevated", className)}>
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
      <Image src={photo.src} alt={photo.alt} fill draggable={false} sizes="(min-width: 640px) 12rem, 40vw" className="pointer-events-none object-cover" />
    </div>
    <figcaption className="flex flex-1 items-center justify-center font-display text-sm italic text-[#3a2f24] sm:text-base">{photo.caption}</figcaption>
  </figure>;
}

function PhotoBody({ card }: { card: Extract<HeroCard, { kind: "photo" }> }) {
  return <div className="mt-5 flex min-h-0 flex-1 flex-col">
    <figure className="mx-auto w-[88%] -rotate-2 rounded-sm bg-[#efe9dd] p-2.5 pb-0 shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image src={card.image.src} alt={card.image.alt} fill draggable={false} sizes="(min-width: 640px) 22rem, 80vw" className="pointer-events-none object-cover" />
      </div>
      <figcaption className="py-2.5 text-center font-display text-base italic text-[#3a2f24]">{card.caption}</figcaption>
    </figure>
    <p className="type-caption mt-5 text-pretty">{card.body}</p>
  </div>;
}

function DeckButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-label={label} onClick={onClick} className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/60 text-muted-foreground transition-[color,border-color,transform] duration-base ease-out-expo hover:-translate-y-0.5 hover:border-accent/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:translate-y-0">{children}</button>;
}
