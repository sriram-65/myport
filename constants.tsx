
import React from 'react';
import { Project, SkillCategory } from './types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Tailwind CSS"],
    icon: "🎨"
  },
  {
    title: "Backend & Servers",
    skills: ["Node.js", "Python", "Flask", "Django", "n8n"],
    icon: "⚙️"
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "SQL"],
    icon: "📊"
  },
  {
    title: "Data Science & AI",
    skills: ["C", "Python", "Google AI Studio", "Predictive Modeling", "AIDS Specialization"],
    icon: "🧠"
  },
  {
    title: "Tools & Auth",
    skills: ["Firebase", "Clerk Authentication", "Git/GitHub"],
    icon: "🛠️"
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Bus Portal with Attendance Tracking",
    description: "A comprehensive solution for transport management featuring OTP verification and real-time attendance tracking.",
    tags: ["React.js", "Flask", "MongoDB", "OTP Service"],
    category: "Full Stack",
    githubUrl: "https://github.com/sriram-65"
  },
  {
    id: 2,
    title: "Notes App with Google API",
    description: "A smart note-taking application with seamless Google Calendar and Drive integration.",
    tags: ["React.js", "Python Flask", "Google API", "MongoDB"],
    category: "Full Stack",
    githubUrl: "https://github.com/sriram-65"
  },
  {
    id: 3,
    title: "Modern Blog Application",
    description: "A full-featured blogging platform with markdown support and user authentication.",
    tags: ["MERN Stack", "Clerk Auth", "Tailwind CSS"],
    category: "Full Stack",
    githubUrl: "https://github.com/sriram-65"
  }
];

export const SOCIAL_LINKS = {
  github: "https://github.com/sriram-65",
  gfg: "https://www.geeksforgeeks.org/profile/sriram6e6zw",
  email: "mailto:sriram@example.com" // Placeholder
};
