export type ProjectStatus = "Live" | "Completed" | "In progress" | "Archived";

export type ProjectAsset = {
  src: string;
  alt: string;
  /** Optional video; `src` is then used as its poster and thumbnail. */
  video?: string;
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
  | { type: "gallery"; eyebrow?: string; title?: string; screenshots: ProjectAsset[] }
  | { type: "results"; metrics: ResultMetric[] }
  | { type: "lessons"; lessons: string[] }
  /** Decision Companion Engine: a live, in-page version of the engine's weighted-sum maths. */
  | { type: "decision-playground"; eyebrow: string; title: string; content: string }
  /** A real terminal transcript next to a screenshot of the same tool on the web. */
  | { type: "cli-and-web"; eyebrow: string; title: string; content: string; transcript: string; screenshot: ProjectAsset };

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
