import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import type { TechnicalChallenge } from "@/lib/project-types";

export function ChallengeTimeline({ challenges, title = "What made it tricky." }: { challenges: TechnicalChallenge[]; title?: string }) {
  return <Section spacing="compact"><Container size="content"><CaseStudyReveal><p className="type-eyebrow">Technical challenges</p><h2 className="type-heading mt-3 text-balance">{title}</h2></CaseStudyReveal><ol className="mt-8 divide-y divide-border border-y border-border">{challenges.map((challenge, index) => <CaseStudyReveal key={challenge.problem}><li className="grid gap-5 py-7 sm:grid-cols-[3rem_1fr]"><span className="font-mono text-sm text-accent">0{index + 1}</span><div className="grid gap-5 lg:grid-cols-3"><Detail label="Problem" value={challenge.problem} /><Detail label="Approach" value={challenge.approach} /><Detail label="Outcome" value={challenge.outcome} /></div></li></CaseStudyReveal>)}</ol></Container></Section>;
}

function Detail({ label, value }: { label: string; value: string }) { return <div><h3 className="text-sm font-semibold">{label}</h3><p className="type-caption mt-2">{value}</p></div>; }
