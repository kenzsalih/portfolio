import Link from "next/link";
import { ArrowLeft, ArrowRight, Grid2X2 } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import type { Project } from "@/lib/project-types";

export function ProjectNavigation({ previous, next }: { previous?: Project; next?: Project }) {
  return <Section spacing="compact" className="border-t border-border bg-muted/35"><Container size="wide"><nav aria-label="Project navigation" className="grid gap-4 md:grid-cols-3"><ProjectDirection project={previous} direction="previous" /><Link href="/#work" className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-border bg-card p-5 text-center shadow-soft-sm transition-[transform,border-color,box-shadow] duration-base ease-out-expo hover:-translate-y-1 hover:border-accent/25 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"><Grid2X2 className="size-5 text-accent" aria-hidden="true" /><span className="mt-3 text-sm font-semibold">Return to projects</span></Link><ProjectDirection project={next} direction="next" /></nav></Container></Section>;
}

function ProjectDirection({ project, direction }: { project?: Project; direction: "previous" | "next" }) {
  const isPrevious = direction === "previous";
  const label = isPrevious ? "Previous project" : "Next project";
  if (!project) return <div className="hidden min-h-32 rounded-xl border border-dashed border-border md:block" aria-hidden="true" />;
  const Icon = isPrevious ? ArrowLeft : ArrowRight;
  return <Link href={`/projects/${project.slug}`} className="group flex min-h-32 flex-col justify-center rounded-xl border border-border bg-card p-5 shadow-soft-sm transition-[transform,border-color,box-shadow] duration-base ease-out-expo hover:-translate-y-1 hover:border-accent/25 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"><span className="type-label flex items-center gap-2">{isPrevious ? <ArrowLeft className="size-3.5" aria-hidden="true" /> : null}{label}{!isPrevious ? <ArrowRight className="size-3.5" aria-hidden="true" /> : null}</span><span className="type-title mt-3">{project.title}</span></Link>;
}
