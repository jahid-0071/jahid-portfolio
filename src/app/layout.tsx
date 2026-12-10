import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/config/site";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollSoundObserver } from "@/components/ScrollSoundObserver";
import { SoundProvider } from "@/components/SoundProvider";
import { SiteBuildIntro } from "@/components/SiteBuildIntro";
import { TechBackground } from "@/components/TechBackground";
import { ThemeProvider } from "@/components/ThemeProvider";
import "@/styles/globals.css";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06070A" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.seo.siteUrl),
  title: SITE_CONFIG.seo.title,
  description: SITE_CONFIG.seo.description,
  keywords: [...SITE_CONFIG.seo.keywords],
  authors: [{ name: SITE_CONFIG.brand.fullName }],
  creator: SITE_CONFIG.brand.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    siteName: `${SITE_CONFIG.brand.fullName} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const sameAs = SITE_CONFIG.socials
    .filter((s) => s.verified)
    .map((s) => s.url);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.brand.fullName,
    description: SITE_CONFIG.seo.description,
    url: SITE_CONFIG.seo.siteUrl,
    ...(SITE_CONFIG.contact.email
      ? { email: `mailto:${SITE_CONFIG.contact.email}` }
      : {}),
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: SITE_CONFIG.brand.university,
    },
    nationality: {
      "@type": "Country",
      name: SITE_CONFIG.brand.location,
    },
    sameAs,
  };

  return (
    <html
      lang="en"
      className={`dark ${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased selection:bg-sky-500/25 selection:text-sky-200">
        <ThemeProvider>
          <SoundProvider>
            <ScrollSoundObserver />
            <TechBackground />
            <SiteBuildIntro />
            <CustomCursor />
            <ScrollProgress />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            {children}
          </SoundProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          // Static JSON-LD generated solely from verified SITE_CONFIG constants
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
