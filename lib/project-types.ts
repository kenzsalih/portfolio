export type ProjectStatus = "Live" | "Completed" | "In progress" | "Archived";

export type ProjectAsset = {
  src: string;
  alt: string;
};

export type EngineeringHighlight = {
  title: string;
  description: string;
  icon: "architecture" | "performance" | "security" | "accessibility" | "scalability" | "maintainability";
};

export type TechnicalChallenge = {
  problem: string;
  approach: string;
  outcome: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
  icon: "workflow" | "insight" | "system" | "quality";
  screenshot?: ProjectAsset;
};

export type TechnologyGroup = {
  label: string;
  technologies: string[];
};

export type ResultMetric = {
  label: string;
  value: string;
  description: string;
};

export type NarrativeBlock = {
  type: "narrative";
  eyebrow: string;
  title: string;
  content: string;
};

export type ProjectContentBlock =
  | NarrativeBlock
  | { type: "engineering-highlights"; items: EngineeringHighlight[] }
  | { type: "technical-challenges"; title?: string; items: TechnicalChallenge[] }
  | { type: "features"; items: ProjectFeature[] }
  | { type: "technology-groups"; groups: TechnologyGroup[] }
  | { type: "gallery"; screenshots: ProjectAsset[] }
  | { type: "results"; metrics: ResultMetric[] }
  | { type: "lessons"; lessons: string[] };

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  projectType: string;
  status: ProjectStatus;
  year?: number;
  technologies: string[];
  categories: string[];
  highlights: string[];
  thumbnail?: ProjectAsset;
  github?: string;
  liveDemo?: string;
  /** Short honest caveat shown under the project intro, e.g. launch status. */
  note?: string;
  featured: boolean;
  order: number;
  content?: ProjectContentBlock[];
};
