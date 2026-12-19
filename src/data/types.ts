/** Shared content types. Edit the data files, not the components. */

export type SkillLevel = 'professional' | 'working' | 'exposure';

export interface Skill {
  name: string;
  /** Devicon path, e.g. "java/java-original" (see devicon.dev). Omit for a generic icon. */
  icon?: string;
  /** Invert dark logos so they stay visible on black. */
  invertIcon?: boolean;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

export interface ExperienceEntry {
  company: string;
  role: string;
  /** ISO month, e.g. "2026-06" */
  start: string;
  /** ISO month; omit for a current role */
  end?: string;
  location?: string;
  description: string;
  responsibilities: string[];
  highlights?: string[];
  technologies: string[];
}

export interface ArchitectureNode {
  label: string;
  detail?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  problem: string;
  solution: string;
  /** Top-to-bottom request flow. */
  architecture: ArchitectureNode[];
  /** Shown under the flow, e.g. side integrations. */
  architectureSide?: string[];
  features: string[];
  /** Only real challenges. The section is hidden while this list is empty. */
  challenges?: { challenge: string; solution: string }[];
  /** Hidden while empty. */
  contribution?: string;
  /** Leave empty until a real URL exists; buttons only render for real links. */
  links?: { github?: string; demo?: string };
}

export interface Poem {
  title: string;
  lines: string[];
  date?: string;
  category?: string;
  /** true = sample entry; renders a visible "placeholder" badge. */
  placeholder?: boolean;
}

export interface GalleryItem {
  /** Path in /public, e.g. "gallery/heron.jpg". Leave undefined for an empty frame. */
  src?: string;
  alt: string;
  caption?: string;
  /** Image dimensions, used to prevent layout shift. */
  width?: number;
  height?: number;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  start?: string;
  end?: string;
  score?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  url?: string;
}
