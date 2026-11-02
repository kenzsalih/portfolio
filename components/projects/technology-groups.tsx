import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Tag } from "@/components/ui/tag";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import type { TechnologyGroup } from "@/lib/project-types";

export function TechnologyGroups({ groups }: { groups: TechnologyGroup[] }) {
  return <Section spacing="compact"><Container size="content"><CaseStudyReveal><p className="type-eyebrow">Technology stack</p><h2 className="type-heading mt-3 text-balance">The system behind the interface.</h2></CaseStudyReveal><dl className="mt-8 divide-y divide-border border-y border-border">{groups.map((group) => <div key={group.label} className="grid gap-4 py-5 sm:grid-cols-[10rem_1fr]"><dt className="text-sm font-semibold">{group.label}</dt><dd className="flex flex-wrap gap-2">{group.technologies.map((technology) => <Tag key={technology}>{technology}</Tag>)}</dd></div>)}</dl></Container></Section>;
}
