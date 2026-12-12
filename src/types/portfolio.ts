export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  portfolio: string;
  whatsapp: string;
  whatsappUrl: string;
}

export interface ProfileInfo {
  name: string;
  monogram: string;
  roleLine: string;
  headline: string;
  location: string;
  summary: string[];
  socialLinks: SocialLinks;
  cvUrl: string;
}

export interface CompetencyGroup {
  id: string;
  title: string;
  items: string[];
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI & CV' | 'Games';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  kind: 'Experience Build' | 'Project';
  year?: string;
  summary: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  responsibilities: string[];
  stack?: string[];
}

export interface ResearchItem {
  id: string;
  institution: string;
  level: string;
  title: string;
  highlights: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gpa?: string;
  location: string;
}

export interface CommunityItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  responsibilities: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}
