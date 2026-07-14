export interface Skill {
  name: string;
  level: number; // percentage, e.g., 90
  icon: string; // Lucide icon name or emoji
  color: string; // color indicator class
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  fullDescription?: string;
  techStack: string[];
  features: string[];
  category: 'Enterprise' | 'Backend' | 'Frontend' | 'Mobile' | 'IoT';
  icon: string;
  isHero?: boolean;
  metrics?: string[];
  githubUrl?: string;
  demoUrl?: string;
  demoData?: any; // To allow active playground simulation
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  techStack: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  feedback: string;
}
