import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";

export function ProjectNarrative({ title, eyebrow, children }: { title: string; eyebrow: string; children: string }) {
  return <Section spacing="compact">
    <Container size="content"><CaseStudyReveal className="max-w-3xl"><p className="type-eyebrow">{eyebrow}</p><h2 className="type-heading mt-3 text-balance">{title}</h2><p className="type-body mt-5 text-lg text-pretty">{children}</p></CaseStudyReveal></Container>
  </Section>;
}
