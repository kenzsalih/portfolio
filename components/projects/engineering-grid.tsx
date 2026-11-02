import { Accessibility, Boxes, Gauge, GitBranch, ShieldCheck, Wrench } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import type { EngineeringHighlight } from "@/lib/project-types";

const icons = { architecture: Boxes, performance: Gauge, security: ShieldCheck, accessibility: Accessibility, scalability: GitBranch, maintainability: Wrench };

export function EngineeringGrid({ items }: { items: EngineeringHighlight[] }) {
  return <Section spacing="compact"><Container size="wide"><CaseStudyReveal><p className="type-eyebrow">Engineering approach</p><h2 className="type-heading mt-3 text-balance">Built for the details that compound.</h2></CaseStudyReveal><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => { const Icon = icons[item.icon]; return <CaseStudyReveal key={item.title}><article className="h-full rounded-xl border border-border bg-card p-5 shadow-soft-sm transition-[transform,box-shadow,border-color] duration-base ease-out-expo hover:-translate-y-1 hover:border-accent/25 hover:shadow-soft"><Icon className="size-5 text-accent" aria-hidden="true" /><h3 className="mt-5 text-base font-semibold">{item.title}</h3><p className="type-caption mt-2">{item.description}</p></article></CaseStudyReveal>; })}</div></Container></Section>;
}
