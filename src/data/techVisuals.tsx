import type { ReactNode } from "react";

export interface TechVisualItem {
  id: string;
  label: string;
  tag: string;
  accent: "sky" | "indigo" | "cyan";
  renderIcon: () => ReactNode;
}

export const TECH_VISUALS: TechVisualItem[] = [
  {
    id: "c",
    label: "C Programming",
    tag: "C LANG",
    accent: "sky",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M32 6L55 19V45L32 58L9 45V19L32 6Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M41.5 24.5C39.2 21.7 35.8 20 32 20C25.4 20 20 25.4 20 32C20 38.6 25.4 44 32 44C35.8 44 39.2 42.3 41.5 39.5"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "cpp",
    label: "C++",
    tag: "C++",
    accent: "indigo",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M32 6L55 19V45L32 58L9 45V19L32 6Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M30.5 24.5C28.7 22.3 26.2 21 23.2 21C18.1 21 14 25.9 14 32C14 38.1 18.1 43 23.2 43C26.2 43 28.7 41.7 30.5 39.5"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M35 32H42M38.5 28.5V35.5M45 32H52M48.5 28.5V35.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "java",
    label: "Java",
    tag: "JAVA",
    accent: "cyan",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M17 31H42V40C42 46.2 36.8 50.5 29.5 50.5C22.2 50.5 17 46.2 17 40V31Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M42 33H46.5C49.5 33 52 35.4 52 38.5C52 41.6 49.5 44 46.5 44H42"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M23 24C23 20.5 26.5 19 26.5 15.5C26.5 13 24.5 11.5 24.5 11.5M32.5 24C32.5 20.5 36 19 36 15.5C36 13 34 11.5 34 11.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M14 55H46"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "python",
    label: "Python",
    tag: "PYTHON",
    accent: "sky",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M31.8 9C22.5 9 23 13 23 13V20H32.5V22.5H17.5C17.5 22.5 11 21.8 11 31.5C11 41.2 16.8 40.8 16.8 40.8H21.5V35C21.5 35 21.2 29.5 27 29.5H36.5C36.5 29.5 42 29.6 42 24.2V14.8C42 14.8 42.8 9 31.8 9Z"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M32.2 55C41.5 55 41 51 41 51V44H31.5V41.5H46.5C46.5 41.5 53 42.2 53 32.5C53 22.8 47.2 23.2 47.2 23.2H42.5V29C42.5 29 42.8 34.5 37 34.5H27.5C27.5 34.5 22 34.4 22 39.8V49.2C22 49.2 21.2 55 32.2 55Z"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="14.5" r="2" fill="currentColor" />
        <circle cx="36.5" cy="49.5" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "javascript",
    label: "JavaScript",
    tag: "JAVASCRIPT",
    accent: "cyan",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <rect
          x="9"
          y="9"
          width="46"
          height="46"
          rx="8"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M27.5 27.5V41.5C27.5 44.5 25.5 46.2 22.8 46.2C20.8 46.2 19.3 45.2 18.4 43.7"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M45 30C44 28.4 42.2 27.5 39.9 27.5C37.1 27.5 35.1 29.2 35.1 31.6C35.1 34.2 37.3 35.2 40.4 36.2C43.5 37.2 45.8 38.3 45.8 41.4C45.8 44.3 43.3 46.3 39.7 46.3C36.8 46.3 34.6 45.1 33.4 43.1"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "typescript",
    label: "TypeScript",
    tag: "TYPESCRIPT",
    accent: "indigo",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <rect
          x="9"
          y="9"
          width="46"
          height="46"
          rx="8"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M16.5 28.5H30.5M23.5 28.5V46"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M45.8 30.2C44.7 28.6 42.8 27.8 40.5 27.8C37.7 27.8 35.7 29.4 35.7 31.8C35.7 34.3 37.9 35.3 41 36.3C44.1 37.3 46.4 38.4 46.4 41.4C46.4 44.2 43.9 46.2 40.3 46.2C37.4 46.2 35.2 45 34 43"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "react",
    label: "React",
    tag: "REACT",
    accent: "sky",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <circle cx="32" cy="32" r="4.5" fill="currentColor" />
        <ellipse
          cx="32"
          cy="32"
          rx="24"
          ry="9.5"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="24"
          ry="9.5"
          transform="rotate(60 32 32)"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="24"
          ry="9.5"
          transform="rotate(120 32 32)"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
    ),
  },
  {
    id: "nextjs",
    label: "Next.js",
    tag: "NEXT.JS",
    accent: "cyan",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <circle
          cx="32"
          cy="32"
          r="23"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M23 42V22L44.5 49.5M41 22V34.5"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "html",
    label: "HTML",
    tag: "HTML5",
    accent: "sky",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M12 10H52L48.4 49.2L32 54.5L15.6 49.2L12 10Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M41 21H23L24 30.5H40L39 40.5L32 42.8L25 40.5L24.5 36.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "css",
    label: "CSS",
    tag: "CSS3",
    accent: "indigo",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M12 10H52L48.4 49.2L32 54.5L15.6 49.2L12 10Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M22 21H42L40.5 30.5H26L40 30.5L39 40.5L32 42.8L25 40.5L24.5 36.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "git",
    label: "Git",
    tag: "GIT",
    accent: "cyan",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <rect
          x="16"
          y="16"
          width="32"
          height="32"
          rx="6"
          transform="rotate(45 32 32)"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <circle cx="27" cy="27" r="3.4" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="39" cy="34" r="3.4" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="27" cy="41" r="3.4" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M27 30.5V37.5M29.8 29L36 32.5"
          stroke="currentColor"
          strokeWidth="2.4"
        />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    tag: "GITHUB",
    accent: "indigo",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "data-structures",
    label: "Data Structures",
    tag: "DATA STRUCTURES",
    accent: "sky",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <circle cx="32" cy="14" r="5" stroke="currentColor" strokeWidth="2.3" />
        <circle cx="18" cy="34" r="5" stroke="currentColor" strokeWidth="2.3" />
        <circle cx="46" cy="34" r="5" stroke="currentColor" strokeWidth="2.3" />
        <circle cx="11" cy="51" r="4.2" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="25" cy="51" r="4.2" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="53" cy="51" r="4.2" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M28.5 18L21 29.5M35.5 18L43 29.5M15.8 38.5L12.6 47M20.2 38.5L23.4 47M48.5 38.5L51.5 47"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "algorithms",
    label: "Algorithms",
    tag: "ALGORITHMS",
    accent: "cyan",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <rect x="10" y="12" width="16" height="11" rx="3" stroke="currentColor" strokeWidth="2.2" />
        <rect x="38" y="12" width="16" height="11" rx="3" stroke="currentColor" strokeWidth="2.2" />
        <rect x="24" y="41" width="16" height="11" rx="3" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M26 17.5H38M18 23V32H32V41M46 23V32H32"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "competitive-programming",
    label: "Competitive Programming",
    tag: "COMPETITIVE CP",
    accent: "indigo",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M20 12H44V26C44 33 38.6 38.5 32 38.5C25.4 38.5 20 33 20 26V12Z"
          stroke="currentColor"
          strokeWidth="2.3"
        />
        <path
          d="M20 16H12V22C12 25.5 15 28 20 28M44 16H52V22C52 25.5 49 28 44 28"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M32 38.5V48M22 52H42M27.5 22L24 25.5L27.5 29M36.5 22L40 25.5L36.5 29"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    tag: "AI",
    accent: "sky",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <rect x="18" y="18" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="32" cy="32" r="5.5" stroke="currentColor" strokeWidth="2.3" />
        <path
          d="M25 9V18M39 9V18M25 46V55M39 46V55M9 25H18M9 39H18M46 25H55M46 39H55"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "ml",
    label: "Machine Learning",
    tag: "ML",
    accent: "indigo",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <circle cx="13" cy="20" r="4" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="13" cy="44" r="4" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="32" cy="14" r="4" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="32" cy="50" r="4" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="51" cy="32" r="4.5" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M17 19L28 15M17 21.5L28 30.5M17 42.5L28 33.5M17 45L28 49M36 16L47.5 29M36 32H46.5M36 48L47.5 35"
          stroke="currentColor"
          strokeWidth="1.9"
        />
      </svg>
    ),
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    tag: "CYBERSECURITY",
    accent: "cyan",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M32 8L51 16V30C51 42.5 42.8 52.2 32 56C21.2 52.2 13 42.5 13 30V16L32 8Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="24.5" y="29" width="15" height="12" rx="2.5" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M27.5 29V25C27.5 22.5 29.5 20.5 32 20.5C34.5 20.5 36.5 22.5 36.5 25V29"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
    ),
  },
  {
    id: "networks",
    label: "Computer Networks",
    tag: "NETWORKS",
    accent: "indigo",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <circle cx="32" cy="32" r="21" stroke="currentColor" strokeWidth="2.3" />
        <ellipse cx="32" cy="32" rx="9.5" ry="21" stroke="currentColor" strokeWidth="2" />
        <path
          d="M11 32H53M15 21.5H49M15 42.5H49"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: "dbms",
    label: "Database Systems",
    tag: "DATABASE",
    accent: "sky",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <ellipse cx="32" cy="16" rx="18" ry="6.5" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M14 16V47C14 50.6 22.1 53.5 32 53.5C41.9 53.5 50 50.6 50 47V16"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M14 31.5C14 35.1 22.1 38 32 38C41.9 38 50 35.1 50 31.5"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
    ),
  },
  {
    id: "os",
    label: "Operating Systems",
    tag: "OS KERNEL",
    accent: "cyan",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <rect x="9" y="13" width="46" height="38" rx="6" stroke="currentColor" strokeWidth="2.4" />
        <path d="M9 22.5H55" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M19 32L25.5 36.5L19 41M30 41H42"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "swe",
    label: "Software Engineering",
    tag: "SOFTWARE ENG",
    accent: "indigo",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <circle cx="32" cy="32" r="7.5" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M32 10V17M32 47V54M10 32H17M47 32H54M16.4 16.4L21.4 21.4M42.6 42.6L47.6 47.6M47.6 16.4L42.6 21.4M21.4 42.6L16.4 47.6"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "web",
    label: "Web Development",
    tag: "WEB DEV",
    accent: "sky",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <rect x="9" y="13" width="46" height="38" rx="6" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M23.5 26.5L17.5 32.5L23.5 38.5M40.5 26.5L46.5 32.5L40.5 38.5M35 24.5L29 40.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "cloud",
    label: "Cloud Computing",
    tag: "CLOUD",
    accent: "cyan",
    renderIcon: () => (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16">
        <path
          d="M19.5 47H45.5C50.5 47 54.5 43 54.5 38C54.5 33.5 51.2 29.8 47 29.1C45.5 21.6 38.9 16 31 16C22.2 16 15 23 14.9 31.7C11.5 32.8 9 35.9 9 39.6C9 43.7 12.7 47 17 47H19.5Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];
