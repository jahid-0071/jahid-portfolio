import type { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core languages used for coursework, algorithms, and web development",
    iconName: "code",
    items: [
      { name: "C", status: "Core Focus" },
      { name: "C++", status: "Practicing" },
      { name: "Java", status: "Building Foundation" },
      { name: "Python", status: "Building Foundation" },
      { name: "JavaScript", status: "Practicing" },
      { name: "TypeScript", status: "Building Foundation" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Crafting accessible, responsive, and structured user interfaces",
    iconName: "layout",
    items: [
      { name: "HTML", status: "Core Focus" },
      { name: "CSS", status: "Core Focus" },
      { name: "React", status: "Building Foundation" },
      { name: "Next.js", status: "Building Foundation" },
      { name: "Tailwind CSS", status: "Practicing" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    subtitle: "Server-side fundamentals and data modeling concepts",
    iconName: "server",
    items: [
      { name: "Node.js", status: "Building Foundation" },
      { name: "REST APIs", status: "Exploring" },
      { name: "Relational Databases", status: "Building Foundation" },
    ],
  },
  {
    id: "cs",
    title: "Computer Science",
    subtitle: "Theoretical and architectural pillars of software engineering",
    iconName: "cpu",
    items: [
      { name: "Data Structures", status: "Core Focus" },
      { name: "Algorithms", status: "Practicing" },
      { name: "Object-Oriented Programming", status: "Practicing" },
      { name: "Discrete Mathematics", status: "Core Focus" },
      { name: "Digital Logic & Electronics", status: "Core Focus" },
      { name: "Operating Systems", status: "Exploring" },
      { name: "DBMS", status: "Exploring" },
      { name: "Computer Networks", status: "Exploring" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    subtitle: "Daily workflow and version control environment",
    iconName: "wrench",
    items: [
      { name: "Git", status: "Practicing" },
      { name: "GitHub", status: "Practicing" },
      { name: "VS Code", status: "Core Focus" },
    ],
  },
  {
    id: "future",
    title: "Future Learning Interests",
    subtitle: "Domains I am actively researching and preparing to specialize in",
    iconName: "sparkles",
    items: [
      { name: "Artificial Intelligence", status: "Exploring" },
      { name: "Machine Learning", status: "Exploring" },
      { name: "Cybersecurity", status: "Exploring" },
      { name: "Competitive Programming", status: "Practicing" },
    ],
  },
];
