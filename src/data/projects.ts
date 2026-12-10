import type { ProjectItem } from "@/types/portfolio";

/**
 * Centralized software portfolio project registry.
 * Currently empty by design — no fictional software projects are listed.
 * When you complete real software projects, append ProjectItem objects to this array
 * and the Projects section will automatically render them alongside the showcase.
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

export const HISTORICAL_PROJECT_SHOWCASE = {
  id: "science-fair-2019-projects",
  badge: "Historical Science Fair Showcase · 2nd Place",
  title: "Daulatpur Upazila Science Fair & Project Show",
  date: "November 2019",
  location: "Daulatpur Upazila",
  participation: "School-level Science Fair and Project Show",
  imageUrl: "/assets/projects/science-fair-2019-project.jpeg",
  imageAlt:
    "Science fair booth displaying the Renewable Energy and Oil-to-Gas project models at Daulatpur Upazila Science Fair in November 2019",
  summary:
    "Early hands-on engineering and science presentation from school life, exhibiting two physical prototype models at the Daulatpur Upazila Science Fair & Project Show.",
  projects: [
    {
      name: "Renewable Energy",
      description:
        "Physical science fair model demonstrating clean renewable energy concepts and small-scale power generation for model structures.",
    },
    {
      name: "Oil-to-Gas Project",
      description:
        "Experimental school-level demonstration exploring the conversion of oil into usable gas fuel through a hands-on apparatus.",
    },
  ],
} as const;
