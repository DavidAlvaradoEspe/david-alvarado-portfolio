export interface SocialLinks {
  youtube: string;
  linkedin: string;
  github?: string;
  email: string;
}

export interface AboutContent {
  avatar: string;
  role: string;
  location: string;
  bio: string[];
  socials: SocialLinks;
  softSkills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  desc: string;
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  category: string;
  description: string;
  image: string;
  stack: string[];
  link?: string;
  repo?: string;
}

export interface CoreSkill {
  name: string;
  level: number;
}

export interface SkillsContent {
  core: CoreSkill[];
  languages: string[];
  frameworks: string[];
  data: string[];
  tooling: string[];
  devops: string[];
}

interface CVSectionBase {
  id: string;
  title: string;
  label: string;
  position: [number, number, number];
}

export interface AboutSection extends CVSectionBase {
  type: 'about';
  content: AboutContent;
}

export interface ExperienceSection extends CVSectionBase {
  type: 'experience';
  content: ExperienceItem[];
}

export interface ProjectsSection extends CVSectionBase {
  type: 'projects';
  content: ProjectItem[];
}

export interface SkillsSection extends CVSectionBase {
  type: 'skills';
  content: SkillsContent;
}

export type CVSection = AboutSection | ExperienceSection | ProjectsSection | SkillsSection;
