# Content Update Guide

All personal details, links, and portfolio records live in centralized TypeScript files under `src/config/` and `src/data/`. You never need to hunt through UI components to update your content.

## 1. Updating Name, Bio, Social Links & Email

Edit `src/config/site.ts`:

- **Name, Title & University:** Update `SITE_CONFIG.brand`.
- **Hero Headline & Summary:** Update `SITE_CONFIG.hero`.
- **About Paragraphs & Areas of Interest:** Update `SITE_CONFIG.about`.
- **GitHub & LinkedIn URLs:** Update `SITE_CONFIG.socials`.
- **Public Email:** Set `SITE_CONFIG.contact.email` from `null` to `"you@example.com"` when you want your email address displayed publicly with a `mailto:` button.

## 2. Adding Completed Projects

Edit `src/data/projects.ts`:

Currently `PROJECTS` is an empty array (`[]`), which displays the **"Every great idea starts somewhere"** coming-soon showcase.

As soon as you add an entry, the live project grid appears automatically:

```ts
export const PROJECTS: ProjectItem[] = [
  {
    id: "student-task-cli",
    title: "TaskFlow CLI",
    summary: "A lightweight command-line task manager written in C with persistent storage.",
    techStack: ["C", "Data Structures", "File I/O"],
    status: "Completed",
    year: "2026",
    githubUrl: "https://github.com/jahid-0071/your-repo",
    // liveUrl: "https://...",
    // image: "/assets/projects/taskflow.png",
  },
];
```

## 3. Updating Skills & Learning Status

Edit `src/data/skills.ts`:

- Add or remove items inside `SKILL_CATEGORIES`.
- Available honest status tags: `"Core Focus"`, `"Practicing"`, `"Building Foundation"`, `"Exploring"`.

## 4. Updating Your Learning Journey

Edit `src/data/journey.ts`:

- Add new milestones to `JOURNEY_MILESTONES`.
- Set `phase` to `"completed"`, `"current"`, or `"upcoming"`.

## 5. Adding Certificates

Edit `src/data/certificates.ts` and add a new object to `CERTIFICATES` (make sure the file exists in `public/assets/certificates/`).

## 6. Adding Achievements

Edit `src/data/achievements.ts` and add a new object to `ACHIEVEMENTS` with `category: "awards"` or `category: "moments"`.

## 7. Updating Education

Edit `src/data/education.ts` to update coursework focus areas, graduation timeline, or verified campus participation.
