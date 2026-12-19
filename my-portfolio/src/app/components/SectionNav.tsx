"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { openPalette } from "@/src/lib/portfolio-events";
import { toggleTheme } from "@/src/lib/theme";
import styles from "../page.module.css";

const links = [
  { href: "/#projects", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export default function SectionNav() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>();
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const clickLock = useRef<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    const ids = links.map(({ href }) => href.slice(2));
    let frame = 0;

    const update = () => {
      frame = 0;
      if (clickLock.current) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const line = window.innerHeight * 0.3;
      let current: string | undefined;
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      }
      if (atBottom && document.getElementById(ids[ids.length - 1])) current = ids[ids.length - 1];
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const release = () => {
      clickLock.current = null;
      update();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("scrollend", release);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", release);
    };
  }, [pathname]);

  const placeIndicator = useCallback(() => {
    const link = activeSection ? linksRef.current?.querySelector<HTMLElement>(`a[href="/#${activeSection}"]`) : null;
    setIndicator(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
  }, [activeSection]);

  useLayoutEffect(() => {
    placeIndicator();
    window.addEventListener("resize", placeIndicator);
    return () => window.removeEventListener("resize", placeIndicator);
  }, [placeIndicator]);

  const selectLink = (href: string) => {
    setOpen(false);
    const id = href.slice(2);
    if (pathname !== "/" || !document.getElementById(id)) return;
    clickLock.current = id;
    setActiveSection(id);
    window.setTimeout(() => {
      if (clickLock.current === id) clickLock.current = null;
    }, 1200);
  };

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <span className={styles.scrollProgress} aria-hidden="true" />
      <div className={styles.navInner}>
        <Link className={styles.navBrand} href="/#top">
          <span className={styles.navMark} aria-hidden="true">JC</span>
          Joshua Cubilla
        </Link>

        <div id="portfolio-menu" ref={linksRef} className={`${styles.navLinks} ${open ? styles.navLinksOpen : ""}`}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={href === `/#${activeSection}` ? "location" : undefined}
              onClick={() => selectLink(href)}>{label}</Link>
          ))}
          <span className={styles.navIndicator} aria-hidden="true"
            style={indicator ? { transform: `translateX(${indicator.left}px)`, width: indicator.width, opacity: 1 } : { opacity: 0 }} />
        </div>

        <div className={styles.navTools}>
          <button type="button" className={styles.searchButton} onClick={openPalette} aria-label="Open command palette">
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button type="button" className={styles.iconButton} onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
            }} aria-label="Toggle color theme">
            <span aria-hidden="true" className={styles.iconMoon}>☾</span>
            <span aria-hidden="true" className={styles.iconSun}>☀</span>
          </button>
          <button type="button" className={`${styles.iconButton} ${styles.menuButton}`}
            aria-expanded={open} aria-controls="portfolio-menu" aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((current) => !current)}>
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
