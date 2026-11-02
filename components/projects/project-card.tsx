"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/tag";
import { hoverLift } from "@/components/shared/motion";
import type { Project } from "@/lib/project-types";
import { cn } from "@/lib/utils";

type ProjectCardProps = { project: Project; index?: number };

const statusClasses: Record<Project["status"], string> = {
  "In progress": "bg-warning/10 text-warning",
  Shipped: "bg-success/10 text-success",
  Archived: "bg-muted text-muted-foreground",
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : index * 0.08 }}
      whileHover={prefersReducedMotion ? undefined : hoverLift}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-soft-sm transition-[border-color,box-shadow] duration-base ease-out-expo hover:border-accent/25 hover:shadow-soft"
    >
      <Link href={`/projects/${project.slug}`} aria-label={`View ${project.title} project`} className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset" />
      {project.thumbnail ? <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        <Image src={project.thumbnail.src} alt={project.thumbnail.alt} fill sizes="(min-width: 1280px) 31vw, (min-width: 768px) 46vw, 100vw" className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.025]" />
      </div> : <div className="flex aspect-[16/10] items-end border-b border-border bg-muted/60 p-5"><span className="font-mono text-xs tracking-[0.12em] text-muted-foreground">PROJECT / NO PREVIEW</span></div>}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div><p className="type-label">{project.projectType}{project.year ? ` · ${project.year}` : ""}</p><h3 className="type-title mt-2">{project.title}</h3></div>
          <Badge className={cn("shrink-0", statusClasses[project.status])}>{project.status}</Badge>
        </div>
        <p className="type-caption mt-3 max-w-md">{project.shortDescription}</p>
        {project.technologies.length ? <div className="mt-6 flex flex-wrap gap-2">{project.technologies.slice(0, 4).map((technology) => <Tag key={technology}>{technology}</Tag>)}</div> : null}
        {(project.github || project.liveDemo) ? <div className="relative z-20 mt-6 flex items-center gap-2 border-t border-border pt-4">
          {project.github ? <ProjectLink href={project.github} label={`View ${project.title} source code`} icon={<Github className="size-4" aria-hidden="true" />} /> : null}
          {project.liveDemo ? <ProjectLink href={project.liveDemo} label={`View ${project.title} live demo`} icon={<ExternalLink className="size-4" aria-hidden="true" />} /> : null}
        </div> : null}
      </div>
    </motion.article>
  );
}

function ProjectLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">{icon}</a>;
}
