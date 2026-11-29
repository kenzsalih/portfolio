"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { isSlidePath } from "@/lib/view-nav";

const scrollKey = (pathname: string) => `portfolio:scroll-position:${pathname}`;

export function ScrollRestoration() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    // Moving between the home page and Side Quests is a slide; ViewSlider owns the scroll there.
    const sliding = previousPath.current !== null && isSlidePath(previousPath.current) && isSlidePath(pathname);
    previousPath.current = pathname;
    const key = scrollKey(pathname);
    const previousBehavior = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const savedPosition = window.sessionStorage.getItem(key);
    if (savedPosition && !sliding) {
      requestAnimationFrame(() => window.scrollTo({ top: Number(savedPosition), behavior: "instant" }));
    }

    const savePosition = () => window.sessionStorage.setItem(key, String(window.scrollY));
    window.addEventListener("pagehide", savePosition);

    return () => {
      savePosition();
      window.removeEventListener("pagehide", savePosition);
      window.history.scrollRestoration = previousBehavior;
    };
  }, [pathname]);

  return null;
}
