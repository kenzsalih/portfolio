import { Hero } from "@/components/sections/hero";
import { Contact } from "@/components/sections/contact";
import { ProjectsSection } from "@/components/projects/projects-section";
import { getProjects } from "@/constants/projects";

export default function HomePage() {
  return <><Hero /><ProjectsSection projects={getProjects()} /><Contact /></>;
}
