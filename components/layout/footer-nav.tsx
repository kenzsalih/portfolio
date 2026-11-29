"use client";

import Link from "next/link";

import { useViewNavigation } from "@/components/layout/use-view-navigation";
import { navigationItems } from "@/constants/navigation";

export function FooterNav() {
  const navigate = useViewNavigation();
  return <nav aria-label="Footer navigation">
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {navigationItems.map((item) => {
        const href = item.href.startsWith("#") ? `/${item.href}` : item.href;
        return <li key={item.href}><Link href={href} onClick={navigate(href)} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link></li>;
      })}
    </ul>
  </nav>;
}
