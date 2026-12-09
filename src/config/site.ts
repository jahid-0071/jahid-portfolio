import type { NavItem, SocialLink } from "@/types/portfolio";

export const SITE_CONFIG = {
  brand: {
    monogram: "JH",
    fullName: "Md. Jahid Hasan",
    shortName: "Jahid Hasan",
    title: "Software Engineering Student",
    university: "Daffodil International University",
    expectedGraduation: "30 April 2029",
    location: "Bangladesh",
    language: "English",
  },
  seo: {
    title: "Md. Jahid Hasan — Software Engineering Student | Portfolio",
    description:
      "Personal developer portfolio of Md. Jahid Hasan, a Software Engineering student at Daffodil International University exploring full-stack engineering, algorithms, AI, and cybersecurity.",
    keywords: [
      "Md. Jahid Hasan",
      "Jahid Hasan",
      "Software Engineering Student",
      "Daffodil International University",
      "Bangladesh Developer Portfolio",
      "Full-Stack Development",
      "Competitive Programming",
      "Artificial Intelligence",
      "Cybersecurity",
    ],
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  },
  hero: {
    eyebrow: "Software Engineering Student · DIU",
    headline: "Exploring ideas.\nEngineering possibilities.",
    summary:
      "Building strong computer science fundamentals at Daffodil International University — developing practical software engineering skills across algorithms, modern web development, artificial intelligence, and cybersecurity.",
    primaryCta: {
      label: "Explore My Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "View My Journey",
      href: "#journey",
    },
    tertiaryCta: {
      label: "Contact Me",
      href: "#contact",
    },
  },
  about: {
    heading: "Curiosity grounded in computer science fundamentals.",
    paragraphs: [
      "I am Md. Jahid Hasan, an undergraduate Software Engineering student at Daffodil International University in Bangladesh, working toward my degree with an expected graduation of 30 April 2029.",
      "My focus is on building a durable foundation first: discrete mathematics, data structures, algorithms, object-oriented design, and how modern software systems run from hardware logic up to full-stack web applications.",
      "Alongside core coursework and problem solving, I am actively curious about how Artificial Intelligence, Machine Learning, and Cybersecurity intersect with reliable software engineering — aiming to grow into a thoughtful, capable engineer who builds practical tools that solve real problems.",
    ],
    pillars: [
      {
        label: "CS Fundamentals",
        detail: "Discrete math, data structures, algorithms, and systems thinking.",
      },
      {
        label: "Modern Web Craft",
        detail: "Clean interfaces and type-safe architectures with React & Next.js.",
      },
      {
        label: "Future Frontiers",
        detail: "Exploring Artificial Intelligence, Machine Learning, and Cybersecurity.",
      },
      {
        label: "Strategic Mindset",
        detail: "Analytical discipline sharpened through competitive chess and olympiads.",
      },
    ],
    areasOfInterest: [
      "Software Engineering",
      "Artificial Intelligence",
      "Machine Learning",
      "Cybersecurity",
      "Full-Stack Development",
      "Data Structures & Algorithms",
      "Competitive Programming",
      "Modern Web Development",
    ],
  },
  assets: {
    profileImage: "/assets/profile/jahid-profile.png",
    profileImageAlt: "Portrait photograph of Md. Jahid Hasan",
  },
  // Verified public email address
  contact: {
    email: "jahidhasan9409@gmail.com" as string | null,
    heading: "Let's connect and build something meaningful.",
    intro:
      "Whether you want to discuss software engineering, computer science fundamentals, collaborative student projects, or learning opportunities, feel free to reach out.",
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      displayName: "jahid-0071",
      url: "https://github.com/jahid-0071",
      verified: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      displayName: "Md. Jahid Hasan",
      url: "https://www.linkedin.com/in/md-jahid-hasan-99a266371/",
      verified: true,
    },
  ] satisfies SocialLink[],
  navigation: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "journey", label: "Journey", href: "#journey" },
    {
      id: "competitive-programming",
      label: "Competitive",
      href: "#competitive-programming",
    },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "certificates", label: "Certificates", href: "#certificates" },
    { id: "achievements", label: "Achievements", href: "#achievements" },
    { id: "education", label: "Education", href: "#education" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
} as const;
