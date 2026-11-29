import { ChallengeTimeline } from "@/components/projects/challenge-timeline";
import { CliAndWeb } from "@/components/projects/cli-and-web";
import { DecisionPlayground } from "@/components/projects/decision-playground";
import { EngineeringGrid } from "@/components/projects/engineering-grid";
import { FeatureGrid } from "@/components/projects/feature-grid";
import { LessonsLearned } from "@/components/projects/lessons-learned";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectNarrative } from "@/components/projects/project-narrative";
import { ResultMetrics } from "@/components/projects/result-metrics";
import { TechnologyGroups } from "@/components/projects/technology-groups";
import type { ProjectContentBlock } from "@/lib/project-types";

export function ProjectContent({ blocks, projectTitle }: { blocks: ProjectContentBlock[]; projectTitle: string }) {
  return <>
    {blocks.map((block, index) => <ProjectContentBlockRenderer key={`${block.type}-${index}`} block={block} projectTitle={projectTitle} />)}
  </>;
}

function ProjectContentBlockRenderer({ block, projectTitle }: { block: ProjectContentBlock; projectTitle: string }) {
  switch (block.type) {
    case "narrative": return <ProjectNarrative eyebrow={block.eyebrow} title={block.title}>{block.content}</ProjectNarrative>;
    case "engineering-highlights": return block.items.length ? <EngineeringGrid items={block.items} /> : null;
    case "technical-challenges": return block.items.length ? <ChallengeTimeline challenges={block.items} title={block.title} /> : null;
    case "features": return block.items.length ? <FeatureGrid features={block.items} /> : null;
    case "technology-groups": return block.groups.length ? <TechnologyGroups groups={block.groups} /> : null;
    case "gallery": return block.screenshots.length ? <ProjectGallery screenshots={block.screenshots} title={projectTitle} eyebrow={block.eyebrow} heading={block.title} /> : null;
    case "results": return block.metrics.length ? <ResultMetrics metrics={block.metrics} /> : null;
    case "lessons": return block.lessons.length ? <LessonsLearned lessons={block.lessons} /> : null;
    case "decision-playground": return <DecisionPlayground eyebrow={block.eyebrow} title={block.title} content={block.content} />;
    case "cli-and-web": return <CliAndWeb eyebrow={block.eyebrow} title={block.title} content={block.content} transcript={block.transcript} screenshot={block.screenshot} />;
  }
}
