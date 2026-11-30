import { ArrowUp, FileText, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { contact } from "@/constants/contact";
import { resumeHref } from "@/constants/navigation";
import { FooterNav } from "@/components/layout/footer-nav";

const socialLinkClasses = "inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

export function Footer() {
  return <footer className="relative z-base border-t border-border bg-background/60 backdrop-blur-sm">
    <Container size="wide" className="grid gap-10 py-12 sm:grid-cols-[1fr_auto] sm:items-start">
      <div className="max-w-sm">
        <Link href="/" className="font-display text-2xl text-foreground transition-colors hover:text-accent">Kenz Salih<span className="text-accent">.</span></Link>
        <p className="type-caption mt-3">Full-stack developer building reliable, considered software.</p>
      </div>
      <div className="flex flex-col gap-6 sm:items-end">
        <FooterNav />
        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <ul className="-ml-2 flex items-center gap-1 sm:ml-0" aria-label="Social links">
            <li><a href={`mailto:${contact.email}`} aria-label="Email" className={socialLinkClasses}><Mail className="size-4" aria-hidden="true" /></a></li>
            <li><a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialLinkClasses}><Github className="size-4" aria-hidden="true" /></a></li>
            {contact.linkedin ? <li><a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socialLinkClasses}><Linkedin className="size-4" aria-hidden="true" /></a></li> : null}
          </ul>
          <Link href={resumeHref} className="inline-flex h-9 items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3.5 text-sm font-medium text-accent transition-[background-color,border-color,transform] duration-base ease-out-expo hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <FileText className="size-4" aria-hidden="true" /> Resume
          </Link>
        </div>
      </div>
    </Container>
    <Container size="wide" className="flex items-center justify-between gap-4 border-t border-border py-6">
      <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Kenz Salih. All rights reserved.</p>
      <a href="#main-content" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">Back to top <ArrowUp className="size-3.5" aria-hidden="true" /></a>
    </Container>
  </footer>;
}
