# Md. Jahid Hasan — Personal Developer Portfolio

Personal portfolio website for **Md. Jahid Hasan**, Software Engineering Student at **Daffodil International University** (Expected Graduation: 30 April 2029).

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4
- **Animations:** Motion for React (`motion/react`)
- **3D Graphics:** Three.js, React Three Fiber, Drei (lazy-loaded with SVG/reduced-motion fallback)
- **Icons:** Lucide React & custom SVG brand marks (`JH` monogram, GitHub, LinkedIn)

## Prerequisites

- **Node.js** 20+ (tested on Node.js v26.14.0)
- **npm** 10+ (tested on npm 11.21.3)

## Installation & Running Locally

Open a terminal inside `D:\PORTFOLIO` and run:

```bash
npm install
npm run dev
```

> **Windows PowerShell note:** If PowerShell blocks `npm.ps1` due to ExecutionPolicy, run commands via `npm.cmd` (for example `npm.cmd run dev`) or use Command Prompt / Git Bash.

Once started, open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the local development server at `http://localhost:3000` |
| `npm run build` | Build the optimized production bundle |
| `npm run start` | Run the production server after building |
| `npm run lint` | Run ESLint checks across the codebase |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

## Project Structure

```text
PORTFOLIO/
├── public/
│   └── assets/
│       ├── profile/        # Profile portrait
│       ├── certificates/   # Verified PDF & PNG certificates
│       ├── achievements/   # Award & ceremony photographs
│       ├── education/      # Optional future university photos
│       └── documents/      # Optional future CV/resume files
├── src/
│   ├── app/                # Next.js App Router pages, SEO routes, & API endpoints
│   ├── components/         # Shared UI components (Navbar, 3D Hero frame, Reveal)
│   ├── config/             # Centralized site identity & social links (site.ts)
│   ├── data/               # Modular data files (skills, journey, projects, certificates, achievements, education)
│   ├── hooks/              # Custom React hooks
│   ├── sections/           # Page sections (Hero through Footer)
│   ├── styles/             # Global styles and CSS theme tokens
│   └── types/              # TypeScript interfaces
├── .env.example            # Optional environment variables template
├── ASSET-GUIDE.md          # Guide to managing images & PDFs
├── CONTENT-GUIDE.md        # Guide to editing portfolio content
└── DEPLOYMENT-GUIDE.md     # Guide to GitHub & Vercel deployment
```

## Troubleshooting

- **Port 3000 already in use:** Run `npx next dev -p 3001` and visit `http://localhost:3001`.
- **Contact form shows "not configured":** Copy `.env.example` to `.env.local` and add your `RESEND_API_KEY` and `CONTACT_RECIPIENT_EMAIL` to enable live email delivery.
- **3D background not appearing:** The 3D orbital canvas is intentionally disabled on small mobile screens or when your system has "Reduce Motion" enabled; a clean geometric SVG fallback appears automatically.
