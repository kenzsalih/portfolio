"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { SIDE_QUESTS_PATH, setPendingTarget } from "@/lib/view-nav";

/**
 * Click handling for nav links. Between the home page and Side Quests the route changes
 * without a scroll jump, so ViewSlider can animate the move. Everywhere else links behave
 * as plain links.
 */
export function useViewNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const onSideQuests = pathname === SIDE_QUESTS_PATH;

  // Have the other view's route ready so the slide starts the moment a link is clicked.
  useEffect(() => {
    if (pathname === "/") router.prefetch(SIDE_QUESTS_PATH);
    else if (onSideQuests) router.prefetch("/");
  }, [pathname, onSideQuests, router]);

  return (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

    if (href === SIDE_QUESTS_PATH) {
      if (pathname !== "/" && !onSideQuests) return;
      event.preventDefault();
      if (!onSideQuests) router.push(SIDE_QUESTS_PATH, { scroll: false });
      return;
    }

    if (onSideQuests && (href.startsWith("#") || href === "/" || href.startsWith("/#"))) {
      event.preventDefault();
      const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "#main-content";
      setPendingTarget(hash);
      router.push("/", { scroll: false });
    }
  };
}
