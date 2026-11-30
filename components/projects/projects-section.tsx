"use client";

import { motion, useReducedMotion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { motionVariants } from "@/components/shared/motion";
import type { Project } from "@/lib/project-types";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const prefersReducedMotion = useReducedMotion();

  return <Section id="work" aria-labelledby="projects-heading" className="scroll-mt-24">
    <Container size="wide">
      <motion.div initial={prefersReducedMotion ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={motionVariants.fadeUp}>
        <SectionHeading eyebrow="Selected work" title="Projects shaped with care." description="A fabric shop that sells by the metre, a handmade-goods store with its own admin app, an embedded machine-learning device and an explainable decision engine, each with the decisions behind it." />
      </motion.div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
    </Container>
  </Section>;
}
