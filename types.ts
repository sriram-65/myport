
export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  category: 'Full Stack' | 'Data Science' | 'Web';
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
}
