"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

import { SIDE_QUESTS_PATH, takePendingTarget } from "@/lib/view-nav";

type View = "home" | "side";

const DURATION = 650;
const EASING = "cubic-bezier(0.16, 1, 0.3, 1)";
/** Matches the sections' scroll-mt-24, so landing on a section clears the sticky nav. */
const SECTION_OFFSET = 96;

const collapse = (panel: HTMLElement) => {
  panel.style.display = "none";
  panel.inert = true;
};

const expand = (panel: HTMLElement) => {
  panel.style.display = "";
  panel.inert = false;
};

const jumpTo = (top: number) => window.scrollTo({ top, behavior: "instant" });

/**
 * Holds the home page and the Side Quests page side by side and slides between them
 * when the route changes between "/" and "/side-quests". Between slides only the visible
 * page is rendered and the track has no transform, so fixed-position children (like the
 * full-screen game player) still cover the window.
 */
export function ViewSlider({ home, side }: { home: React.ReactNode; side: React.ReactNode }) {
  const pathname = usePathname();
  const view: View = pathname === SIDE_QUESTS_PATH ? "side" : "home";
  const [initialView] = useState(view);

  const trackRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const sideRef = useRef<HTMLDivElement>(null);
  const shownRef = useRef<View>(view);
  const homeScrollRef = useRef(0);
  const finishRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const homePanel = homeRef.current;
    const sidePanel = sideRef.current;
    if (!track || !homePanel || !sidePanel || view === shownRef.current) return;

    finishRef.current?.();
    const toSide = view === "side";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = window.scrollY;

    expand(homePanel);
    expand(sidePanel);

    let leaving: HTMLElement;
    let shift: number;
    if (toSide) {
      // Keep the page where it is; draw Side Quests at the current scroll so it slides in at the top of the screen.
      homeScrollRef.current = start;
      leaving = homePanel;
      sidePanel.style.transform = `translateY(${start}px)`;
      shift = 0;
    } else {
      // Jump the home page to where we are heading, and counter-shift Side Quests so it doesn't visibly move.
      const target = takePendingTarget();
      const section = target ? document.querySelector<HTMLElement>(target) : null;
      const landing = section ? Math.max(0, section.getBoundingClientRect().top + start - SECTION_OFFSET) : homeScrollRef.current;
      leaving = sidePanel;
      shift = landing - start;
      sidePanel.style.transform = `translateY(${shift}px)`;
      jumpTo(landing);
    }

    const from = toSide ? "0%" : "-100%";
    const to = toSide ? "-100%" : "0%";
    let animation: Animation | null = null;
    const finish = () => {
      if (finishRef.current !== finish) return;
      finishRef.current = null;
      animation?.cancel();
      track.style.transform = "";
      sidePanel.style.transform = "";
      collapse(leaving);
      if (toSide) jumpTo(0);
      shownRef.current = view;
    };
    finishRef.current = finish;

    if (reduced) { finish(); return; }

    animation = track.animate([{ transform: `translateX(${from})` }, { transform: `translateX(${to})` }], { duration: DURATION, easing: EASING, fill: "forwards" });
    animation.finished.then(finish).catch(() => {});
  }, [view]);

  return <div className="overflow-x-clip">
    <div ref={trackRef} className="flex items-start">
      <div ref={homeRef} className="w-full shrink-0" style={initialView === "side" ? { display: "none" } : undefined} inert={initialView === "side"}>{home}</div>
      <div ref={sideRef} className="w-full shrink-0" style={initialView === "home" ? { display: "none" } : undefined} inert={initialView === "home"}>{side}</div>
    </div>
  </div>;
}
