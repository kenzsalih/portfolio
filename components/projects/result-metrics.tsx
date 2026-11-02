import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import type { ResultMetric } from "@/lib/project-types";

export function ResultMetrics({ metrics }: { metrics: ResultMetric[] }) {
  return <Section spacing="compact"><Container size="wide"><CaseStudyReveal><p className="type-eyebrow">Results</p><h2 className="type-heading mt-3 text-balance">Meaningful outcomes, measured with intent.</h2></CaseStudyReveal><dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{metrics.map((metric) => <CaseStudyReveal key={metric.label}><div className="rounded-xl border border-border bg-card p-5 shadow-soft-sm"><dt className="text-sm font-medium text-muted-foreground">{metric.label}</dt><dd className="mt-4 font-display text-4xl leading-tight text-foreground">{metric.value}</dd><p className="type-caption mt-3">{metric.description}</p></div></CaseStudyReveal>)}</dl></Container></Section>;
}
