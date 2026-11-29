import { ViewSlider } from "@/components/layout/view-slider";
import { ProjectsSection } from "@/components/projects/projects-section";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { SideQuests } from "@/components/sections/side-quests";
import { getProjects } from "@/constants/projects";

/**
 * "/" and "/side-quests" share this layout, so moving between them keeps both views
 * mounted and ViewSlider can slide one out and the other in.
 */
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <>
    <ViewSlider
      home={<><Hero /><ProjectsSection projects={getProjects()} /><Contact /></>}
      side={<SideQuests />}
    />
    {children}
  </>;
}
