export type Skill = string;

export interface Highlight {
  id: string;
  text: string;
  metric?: string;
}

export interface Profile {
  name: string;
  headline: string;
  positioning: string;
  location: string;
  email: string;
  spokenLanguages: string[];
  links: {
    github: string;
    linkedin: string;
  };
}

export interface Role {
  id: string;
  title: string;
  timeframe: string;
  location: string;
  summary: string;
  highlights: Highlight[];
  skills: Skill[];
  defaultExpanded?: boolean;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Company {
  id: string;
  name: string;
  location: string;
  timeframe: string;
  links?: ExternalLink[];
  roles: Role[];
}

export type ProjectVisualKind = "soundweave" | "neurocoda" | "aig" | "ubisoft-rl";

export interface CaseStudyMeta {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  roleContext: string;
  summary: string;
  highlights: Highlight[];
  skills: Skill[];
  repoUrl: string;
  liveUrl?: string;
  visual: ProjectVisualKind;
}

export interface Experiment {
  id: string;
  title: string;
  year: string;
  summary: string;
  skills: Skill[];
  repoUrl: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  credential: string;
  specialization?: string;
  location: string;
  timeframe: string;
  highlights: Highlight[];
}

export interface StageArtifact {
  id: string;
  title: string;
  caption: string;
  metric: string;
  href: string;
  linkLabel: string;
  visual: ProjectVisualKind;
  skills: Skill[];
  /** Resting desktop layout coordinates relative to the Hero Stage */
  layout: {
    x: number;
    y: number;
    rotate: number;
    zIndex: number;
  };
}
