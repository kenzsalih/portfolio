import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import type { ProjectAsset } from "@/lib/project-types";

export function CliAndWeb({ eyebrow, title, content, transcript, screenshot }: { eyebrow: string; title: string; content: string; transcript: string; screenshot: ProjectAsset }) {
  return <Section spacing="compact">
    <Container size="content">
      <CaseStudyReveal className="max-w-3xl">
        <p className="type-eyebrow">{eyebrow}</p>
        <h2 className="type-heading mt-3 text-balance">{title}</h2>
        <p className="type-body mt-5 text-lg text-pretty">{content}</p>
      </CaseStudyReveal>

      <div className="mt-10 grid items-start gap-5 lg:grid-cols-2">
        <CaseStudyReveal>
          <figure>
            <div className="overflow-hidden rounded-xl border border-border bg-[hsl(222_30%_5%)] shadow-soft">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span aria-hidden="true" className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span aria-hidden="true" className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">python main.py</span>
              </div>
              <pre tabIndex={0} aria-label="Command-line output" className="max-h-[26rem] overflow-auto p-4 font-mono text-[0.6875rem] leading-[1.6] text-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:text-xs">{transcript}</pre>
            </div>
            <figcaption className="type-caption mt-3"><span className="font-medium text-foreground">1 · The tool.</span> The command-line interface, which came first and is still the main way to use it.</figcaption>
          </figure>
        </CaseStudyReveal>
        <CaseStudyReveal>
          <figure>
            <div className="overflow-hidden rounded-xl border border-border bg-muted shadow-soft">
              <Image src={screenshot.src} alt={screenshot.alt} width={1600} height={1072} sizes="(min-width: 1024px) 36rem, 100vw" className="h-auto w-full" />
            </div>
            <figcaption className="type-caption mt-3"><span className="font-medium text-foreground">2 · The doorway.</span> The web page, which runs the same Python engine in the browser, so there is nothing to clone or install.</figcaption>
          </figure>
        </CaseStudyReveal>
      </div>
    </Container>
  </Section>;
}
