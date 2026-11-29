"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { navigationItems, resumeHref } from "@/constants/navigation";
import { Container } from "@/components/layout/container";
import { useViewNavigation } from "@/components/layout/use-view-navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SIDE_QUESTS_PATH, isSlidePath } from "@/lib/view-nav";

function useScrollState() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 12);
      setProgress(max > 0 ? Math.min(top / max, 1) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return { progress, scrolled };
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState<string>();
  const pathname = usePathname();

  useEffect(() => {
    const sections = navigationItems
      .filter(({ href }) => href.startsWith("#"))
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.3, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return pathname === SIDE_QUESTS_PATH ? SIDE_QUESTS_PATH : activeSection;
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerId = useId();
  const prefersReducedMotion = useReducedMotion();
  const activeSection = useActiveSection();
  const { progress, scrolled } = useScrollState();
  const navigate = useViewNavigation();
  const pathname = usePathname();
  const items = isSlidePath(pathname) ? navigationItems : navigationItems.map((item) => ({ ...item, href: item.href.startsWith("#") ? `/${item.href}` : item.href }));

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const drawer = drawerRef.current;
    const menuButton = menuButtonRef.current;
    const focusableSelector = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";
    const focusable = () => Array.from(drawer?.querySelectorAll<HTMLElement>(focusableSelector) ?? []);
    const first = focusable()[0];
    first?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      (previouslyFocused ?? menuButton)?.focus();
    };
  }, [isOpen]);

  const drawerTransition = prefersReducedMotion ? { duration: 0 } : { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <header className="sticky top-0 z-header">
      <motion.div className="absolute left-0 top-0 h-px w-full origin-left bg-accent" style={{ scaleX: progress }} />
      <Container size="wide" className="pt-3 sm:pt-4">
        <motion.nav
          aria-label="Primary navigation"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={cn("flex h-14 items-center justify-between rounded-xl border px-3 transition-[background-color,box-shadow,border-color] duration-base ease-out-expo sm:h-16 sm:px-4", scrolled ? "border-border/80 bg-background/80 shadow-soft backdrop-blur-xl" : "border-transparent bg-background/50 backdrop-blur-sm")}
        >
          <Link href="/" onClick={navigate("/")} aria-label="Kenz Salih home" className="rounded-md px-2 py-1 font-display text-xl text-foreground transition-colors hover:text-accent">
            Kenz Salih<span className="text-accent">.</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {items.map((item) => <NavigationLink key={item.href} {...item} active={activeSection === item.href || pathname === item.href} onClick={navigate(item.href)} />)}
          </div>

          <div className="hidden md:block">
            <Link href={resumeHref} aria-current={pathname === resumeHref ? "page" : undefined} className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-accent-foreground shadow-soft transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
              Resume
            </Link>
          </div>

          <Button ref={menuButtonRef} variant="ghost" size="sm" className="md:hidden" aria-expanded={isOpen} aria-controls={drawerId} aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setIsOpen((open) => !open)}>
            <Menu className="size-5" aria-hidden="true" />
          </Button>
        </motion.nav>
      </Container>

      <AnimatePresence>
        {isOpen ? <MobileDrawer items={items} drawerId={drawerId} drawerRef={drawerRef} activeSection={activeSection} onClose={() => setIsOpen(false)} onNavigate={navigate} transition={drawerTransition} /> : null}
      </AnimatePresence>
    </header>
  );
}

function NavigationLink({ label, href, active, onClick }: { label: string; href: string; active: boolean; onClick: React.MouseEventHandler<HTMLAnchorElement> }) {
  return <a href={href} onClick={onClick} aria-current={active ? "location" : undefined} className={cn("relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground", active ? "text-foreground" : "text-muted-foreground")}>
    {label}
    {active ? <motion.span layoutId="active-navigation-link" className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" transition={{ duration: 0.25 }} /> : null}
  </a>;
}

type MobileDrawerProps = { items: readonly { label: string; href: string }[]; drawerId: string; drawerRef: React.RefObject<HTMLDivElement | null>; activeSection: string | undefined; onClose: () => void; onNavigate: (href: string) => React.MouseEventHandler<HTMLAnchorElement>; transition: { duration: number; ease?: readonly [number, number, number, number] } };

function MobileDrawer({ items, drawerId, drawerRef, activeSection, onClose, onNavigate, transition }: MobileDrawerProps) {
  return <motion.div className="fixed inset-0 z-overlay md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition}>
    <button type="button" aria-label="Close navigation menu" className="absolute inset-0 cursor-default bg-foreground/10 backdrop-blur-[1px]" onClick={onClose} />
    <motion.div ref={drawerRef} id={drawerId} role="dialog" aria-modal="true" aria-label="Navigation menu" className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-border bg-background p-5 shadow-elevated" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={transition}>
      <div className="flex items-center justify-between">
        <span className="font-display text-xl">Kenz Salih<span className="text-accent">.</span></span>
        <Button variant="ghost" size="sm" aria-label="Close navigation menu" onClick={onClose}><X className="size-5" aria-hidden="true" /></Button>
      </div>
      <nav aria-label="Mobile navigation" className="mt-12 flex flex-col gap-1">
        {items.map((item) => <a key={item.href} href={item.href} aria-current={activeSection === item.href ? "location" : undefined} onClick={(event) => { onNavigate(item.href)(event); onClose(); }} className={cn("rounded-lg px-3 py-3 text-lg font-medium transition-colors hover:bg-muted hover:text-foreground", activeSection === item.href ? "bg-muted text-foreground" : "text-muted-foreground")}>{item.label}</a>)}
      </nav>
      <Link href={resumeHref} onClick={onClose} className="mt-auto inline-flex h-12 items-center justify-center rounded-lg bg-accent px-5 text-base font-medium text-accent-foreground shadow-soft transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 hover:bg-accent/90">Resume</Link>
    </motion.div>
  </motion.div>;
}
