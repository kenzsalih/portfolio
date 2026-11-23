"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    const onPointerMove = (event: PointerEvent) => {
      cursorRef.current?.style.setProperty("transform", `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`);
      const overField = event.target instanceof Element && Boolean(event.target.closest('input, textarea, select, [contenteditable="true"]'));
      cursorRef.current?.setAttribute("data-over-field", String(overField));
      if (!cursorRef.current?.dataset.visible) {
        cursorRef.current?.setAttribute("data-visible", "true");
      }
    };

    const enable = () => {
      document.documentElement.classList.add("custom-cursor-active");
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    };

    const disable = () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onPointerMove);
      cursorRef.current?.removeAttribute("data-visible");
    };

    const update = () => (mediaQuery.matches ? enable() : disable());
    update();
    mediaQuery.addEventListener("change", update);

    return () => {
      disable();
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  return <div ref={cursorRef} aria-hidden="true" className="custom-cursor" />;
}
