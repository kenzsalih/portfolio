import { CheckCircle2, Layers3, Lightbulb, Workflow } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import type { ProjectFeature } from "@/lib/project-types";

const icons = { workflow: Workflow, insight: Lightbulb, system: Layers3, quality: CheckCircle2 };

export function FeatureGrid({ features }: { features: ProjectFeature[] }) {
  return <Section spacing="compact"><Container size="wide"><CaseStudyReveal><p className="type-eyebrow">Key features</p><h2 className="type-heading mt-3 text-balance">Made to feel simple, even when the work is not.</h2></CaseStudyReveal><div className="mt-8 grid gap-4 md:grid-cols-2">{features.map((feature) => { const Icon = icons[feature.icon]; return <CaseStudyReveal key={feature.title}><article className="h-full rounded-xl border border-border bg-card p-6 shadow-soft-sm"><Icon className="size-5 text-accent" aria-hidden="true" /><h3 className="mt-7 text-lg font-semibold tracking-[-0.02em]">{feature.title}</h3><p className="type-body mt-3">{feature.description}</p></article></CaseStudyReveal>; })}</div></Container></Section>;
}
