export interface SocialLinks {
  github: string;
  linkedin: string;
  codechef: string;
  email: string;
}

export interface ProfileMetric {
  value: string;
  label: string;
  context: string;
}

export interface ProfileData {
  fullName: string;
  shortBrand: string;
  title: string;
  location: string;
  email: string;
  heroImage: string;
  heroImageAlt: string;
  aboutImage: string;
  aboutImageAlt: string;
  summary: string;
  aboutBio: string[];
  careerGoal: string;
  socials: SocialLinks;
  metrics: ProfileMetric[];
  quickFacts: { label: string; value: string }[];
  formspreeEndpoint: string;
}

export type SkillCategoryId =
  | 'all'
  | 'fullstack'
  | 'seo'
  | 'databases'
  | 'cs_soft';

export interface SkillItem {
  name: string;
  level: 'Intermediate' | 'Core Focus';
  progress: number;
  detail: string;
}

export interface SkillGroup {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  subtitle: string;
  proficiencyLabel: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'SEO & Growth' | 'Backend & Auth';
  pitch: string;
  problemAndRole: string;
  techStack: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  highlights: string[];
  year: string;
}

export interface SeoPillar {
  id: string;
  title: string;
  summary: string;
  tactics: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  coursework?: string[];
  notes: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialNote: string;
  verifyUrl?: string;
}

export interface LightboxAsset {
  src: string;
  title: string;
  caption: string;
  meta: string;
}
