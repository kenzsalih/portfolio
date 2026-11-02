import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";

export function LessonsLearned({ lessons }: { lessons: string[] }) {
  return <Section spacing="compact"><Container size="content"><CaseStudyReveal><div className="rounded-2xl border border-border bg-muted/55 p-6 sm:p-10"><p className="type-eyebrow">Lessons learned</p><h2 className="type-heading mt-3 text-balance">What this work clarified.</h2><ul className="mt-7 space-y-5">{lessons.map((lesson) => <li key={lesson} className="flex gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" /><p className="type-body">{lesson}</p></li>)}</ul></div></CaseStudyReveal></Container></Section>;
}
