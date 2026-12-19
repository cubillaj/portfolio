import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import SectionNav from "./components/SectionNav";
import PortfolioChat from "./components/PortfolioChat";
import CommandPalette from "./components/CommandPalette";
import ScrollReveal from "./components/ScrollReveal";
import { projects } from "./data/projects";
import { site, siteUrl } from "./data/site";
import { THEME_SCRIPT } from "@/src/lib/theme";
import styles from "./page.module.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/logo.svg" },
  openGraph: { type: "website", siteName: site.name, title: `${site.name} | ${site.role}`, description: site.description, url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  sameAs: [site.github, site.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Pampanga State University" },
  knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Redis", "Stripe", "Socket.IO"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const paletteProjects = projects.map(({ slug, title, statusLabel }) => ({ slug, title, statusLabel }));

  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a className={styles.skipLink} href="#main">Skip to content</a>
        <SectionNav />
        {children}
        <PortfolioChat />
        <ScrollReveal />
        <CommandPalette projects={paletteProjects}
          links={{ github: site.github, linkedin: site.linkedin, email: site.email, resumeUrl: site.resumeUrl }} />
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <p>© {new Date().getFullYear()} {site.name} · Built with Next.js</p>
            <nav aria-label="Footer links">
              <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              {site.email && <a href={`mailto:${site.email}`}>Email</a>}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
