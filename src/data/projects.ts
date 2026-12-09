import type { ProjectItem } from "@/types/portfolio";

/**
 * Centralized project registry.
 * Currently empty by design — no fictional projects are listed.
 * When you complete real projects, append ProjectItem objects to this array
 * and the Projects section will automatically switch from the architectural
 * coming-soon showcase to the live project grid.
 */
export const PROJECTS: ProjectItem[] = [];

export const PROJECTS_EMPTY_STATE = {
  badge: "Building Foundations",
  heading: "Every great idea starts somewhere.",
  description:
    "I'm currently developing my engineering skills and preparing to build meaningful software projects. This space will feature my work as it evolves.",
  upcomingTracks: [
    {
      label: "Algorithms & CLI Tools",
      detail: "Applied data structures and problem-solving utilities in C / C++ / Python.",
    },
    {
      label: "Full-Stack Web Apps",
      detail: "Type-safe applications crafted with Next.js, TypeScript, and clean APIs.",
    },
    {
      label: "Security & AI Experiments",
      detail: "Exploratory builds as coursework advances into AI, ML, and Cybersecurity.",
    },
  ],
} as const;
