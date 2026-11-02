import { ProjectContent } from "@/components/projects/project-content";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectNavigation } from "@/components/projects/project-navigation";
import type { Project } from "@/lib/project-types";

export function ProjectDetail({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
  return <article aria-label={`${project.title} case study`}>
    <ProjectHero project={project} />
    <ProjectContent blocks={project.content ?? []} projectTitle={project.title} />
    <ProjectNavigation previous={previous} next={next} />
  </article>;
}
