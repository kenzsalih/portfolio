"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const scrollKey = (pathname: string) => `portfolio:scroll-position:${pathname}`;

export function ScrollRestoration() {
  const pathname = usePathname();

  useEffect(() => {
    const key = scrollKey(pathname);
    const previousBehavior = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const savedPosition = window.sessionStorage.getItem(key);
    if (savedPosition) {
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
