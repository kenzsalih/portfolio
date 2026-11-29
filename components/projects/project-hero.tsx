import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Info } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { StatusBadge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/lib/project-types";

export function ProjectHero({ project }: { project: Project }) {
  return <Section spacing="compact" className="pt-10 sm:pt-14">
    <Container size="content">
      <Link href="/#work" className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"><ArrowLeft className="size-4" aria-hidden="true" /> Back to projects</Link>
      <div className="mt-10 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3"><p className="type-eyebrow">{project.projectType}{project.year ? ` · ${project.year}` : ""}</p><StatusBadge status={project.status} /></div>
        <h1 className="type-display mt-4 text-balance">{project.title}</h1>
        <p className="type-body mt-6 max-w-2xl text-lg text-pretty">{project.shortDescription}</p>
        {project.note ? <p className="mt-5 flex max-w-2xl gap-3 rounded-xl border border-border bg-card/60 px-4 py-3 text-sm leading-6 text-muted-foreground"><Info className="mt-1 size-4 shrink-0 text-info" aria-hidden="true" /><span className="space-y-2">{project.note.split(/\n{2,}/).map((paragraph) => <span key={paragraph} className="block">{paragraph}</span>)}</span></p> : null}
        {project.technologies.length ? <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul> : null}
        {(project.github || project.liveDemo) ? <div className="mt-8 flex flex-wrap gap-3">{project.github ? <ProjectAction href={project.github} icon={<Github className="size-4" aria-hidden="true" />}>View source</ProjectAction> : null}{project.liveDemo ? <ProjectAction href={project.liveDemo} icon={<ExternalLink className="size-4" aria-hidden="true" />}>Live demo</ProjectAction> : null}</div> : null}
      </div>
      {project.thumbnail ? <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted shadow-soft sm:mt-16"><Image src={project.thumbnail.src} alt={project.thumbnail.alt} fill priority sizes="(min-width: 1200px) 72rem, 100vw" className="object-cover" /></div> : null}
    </Container>
  </Section>;
}

function ProjectAction({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-accent-foreground shadow-soft transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">{children}{icon}</a>;
}
