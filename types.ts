export interface Contact {
  type: 'email' | 'phone' | 'github' | 'linkedin' | 'location';
  value: string;
  url?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
}

export interface Project {
  name: string;
  technologies: string[];
  description: string;
  url?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  contacts: Contact[];
  profile: string;
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  achievements: string[];
  cvUrl: string;
}