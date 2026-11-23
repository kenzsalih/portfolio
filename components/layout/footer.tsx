import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { contact } from "@/constants/contact";
import { navigationItems } from "@/constants/navigation";

const socialLinkClasses = "inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

export function Footer() {
  return <footer className="relative z-base border-t border-border bg-background/60 backdrop-blur-sm">
    <Container size="wide" className="grid gap-10 py-12 sm:grid-cols-[1fr_auto] sm:items-start">
      <div className="max-w-sm">
        <Link href="/" className="font-display text-2xl text-foreground transition-colors hover:text-accent">Kenz Salih<span className="text-accent">.</span></Link>
        <p className="type-caption mt-3">Full-stack developer building reliable, considered software.</p>
      </div>
      <div className="flex flex-col gap-6 sm:items-end">
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navigationItems.map((item) => <li key={item.href}><Link href={`/${item.href}`} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link></li>)}
          </ul>
        </nav>
        <ul className="-ml-2 flex items-center gap-1 sm:-mr-2 sm:ml-0" aria-label="Social links">
          <li><a href={`mailto:${contact.email}`} aria-label="Email" className={socialLinkClasses}><Mail className="size-4" aria-hidden="true" /></a></li>
          <li><a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialLinkClasses}><Github className="size-4" aria-hidden="true" /></a></li>
          {contact.linkedin ? <li><a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socialLinkClasses}><Linkedin className="size-4" aria-hidden="true" /></a></li> : null}
        </ul>
      </div>
    </Container>
    <Container size="wide" className="flex items-center justify-between gap-4 border-t border-border py-6">
      <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Kenz Salih. All rights reserved.</p>
      <a href="#main-content" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">Back to top <ArrowUp className="size-3.5" aria-hidden="true" /></a>
    </Container>
  </footer>;
}
