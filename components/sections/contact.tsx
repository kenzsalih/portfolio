import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import { CopyEmailButton } from "@/components/sections/copy-email-button";
import { contact } from "@/constants/contact";
import { resumeHref } from "@/constants/navigation";

type ContactLink = { label: string; detail: string; href: string; icon: React.ReactNode; external?: boolean };

export function Contact() {
  const links: ContactLink[] = [
    { label: "GitHub", detail: contact.github.replace("https://", ""), href: contact.github, icon: <Github className="size-4" aria-hidden="true" />, external: true },
    ...(contact.linkedin ? [{ label: "LinkedIn", detail: contact.linkedin.replace(/^https:\/\/(www\.)?/, ""), href: contact.linkedin, icon: <Linkedin className="size-4" aria-hidden="true" />, external: true }] : []),
    { label: "Resume", detail: "Skills, experience and PDF", href: resumeHref, icon: <FileText className="size-4" aria-hidden="true" /> },
  ];

  return <Section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
    <Container size="wide">
      <CaseStudyReveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 shadow-soft backdrop-blur-sm sm:p-10 lg:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/[0.08] blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:gap-16">
            <div>
              <p className="type-eyebrow">Contact</p>
              <h2 id="contact-heading" className="type-display mt-4 max-w-[14ch] text-balance">Have a project in mind? <em className="text-accent">Let&rsquo;s talk.</em></h2>
              <p className="type-body mt-6 max-w-lg text-pretty sm:text-lg">{contact.availability} If you&rsquo;re hiring, need something built, or just want to talk through an idea, I&rsquo;d be glad to hear from you.</p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href={`mailto:${contact.email}`} className="group inline-flex items-center gap-3 font-display text-2xl text-foreground transition-colors hover:text-accent sm:text-3xl">
                  <Mail className="size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="break-all underline decoration-border decoration-1 underline-offset-[0.3em] transition-[text-decoration-color] group-hover:decoration-accent">{contact.email}</span>
                </a>
                <CopyEmailButton email={contact.email} className="self-start sm:self-auto" />
              </div>
            </div>

            <div className="flex flex-col justify-end">
              <p className="type-label">Elsewhere</p>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {links.map((link) => <li key={link.label}>
                  <a href={link.href} {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})} className="group flex items-center gap-4 py-4 transition-colors">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background/60 text-muted-foreground transition-colors group-hover:border-accent/30 group-hover:text-accent">{link.icon}</span>
                    <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-foreground">{link.label}</span><span className="block truncate text-sm text-muted-foreground">{link.detail}</span></span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-[transform,color] duration-base ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                  </a>
                </li>)}
              </ul>
            </div>
          </div>
        </div>
      </CaseStudyReveal>
    </Container>
  </Section>;
}
