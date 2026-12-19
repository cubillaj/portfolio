"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "../data/projects";
import { usesTech } from "../data/tech";
import { cloudinaryUrl, FILTER_EVENT, type FilterDetail } from "@/src/lib/portfolio-events";
import styles from "../page.module.css";

type Filter = { kind: "all" } | { kind: "category"; value: ProjectCategory } | { kind: "tech"; value: string };

const VISIBLE_TAGS = 4;

export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>({ kind: "all" });
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onFilter = (event: Event) => {
      const { tech } = (event as CustomEvent<FilterDetail>).detail;
      setFilter({ kind: "tech", value: tech });
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(FILTER_EVENT, onFilter);
    return () => window.removeEventListener(FILTER_EVENT, onFilter);
  }, []);

  const visible = projects.filter((project) => {
    if (filter.kind === "all") return !project.featured;
    if (filter.kind === "category") return project.categories.includes(filter.value);
    return usesTech(project, filter.value);
  });

  const isActive = (candidate: Filter) =>
    candidate.kind === filter.kind && (candidate.kind === "all" || ("value" in filter && candidate.value === filter.value));

  return (
    <div ref={rootRef} className={styles.explorer}>
      <div className={styles.filters} data-reveal role="toolbar" aria-label="Filter projects">
        {[{ kind: "all" } as Filter, ...projectCategories.map((value): Filter => ({ kind: "category", value }))].map((option) => (
          <button key={option.kind === "all" ? "all" : option.value} type="button"
            className={styles.chip} aria-pressed={isActive(option)} onClick={() => setFilter(option)}>
            {option.kind === "all" ? "More work" : option.value}
            <span>{option.kind === "all"
              ? projects.filter((project) => !project.featured).length
              : projects.filter((project) => project.categories.includes(option.value as ProjectCategory)).length}</span>
          </button>
        ))}
        {filter.kind === "tech" && (
          <button type="button" className={styles.chip} aria-pressed="true" onClick={() => setFilter({ kind: "all" })}>
            Uses {filter.value} <span aria-label="Clear filter">✕</span>
          </button>
        )}
      </div>

      <p className={styles.srOnly} role="status" aria-live="polite">{visible.length} projects shown</p>

      <ul className={styles.workList}>
        {visible.map((project) => {
          const thumb = project.images?.[0];
          return (
            <li key={project.slug} id={filter.kind === "all" ? project.slug : undefined} className={styles.workRow} data-project data-reveal>
              <div className={styles.workThumb} aria-hidden="true">
                {thumb
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={cloudinaryUrl(thumb.src, 320)} alt="" loading="lazy" decoding="async" />
                  : <span>{project.title.split(/\s+/).slice(0, 2).map((word) => word[0]).join("")}</span>}
              </div>
              <div className={styles.workMain}>
                <h3>
                  <Link href={`/projects/${project.slug}`} className={styles.stretched}>{project.title}</Link>
                  {project.featured && <span className={styles.badge}>Featured</span>}
                </h3>
                <p>{project.summary}</p>
                <p className={styles.workHard}><span>Hard part:</span>{project.highlights[0]}</p>
              </div>
              <div className={styles.workMeta}>
                <span className={styles.badge}>{project.statusLabel}</span>
                <ul className={styles.tags} aria-label="Built with">
                  {project.tags.slice(0, VISIBLE_TAGS).map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
              <span className={styles.workArrow} aria-hidden="true">→</span>
            </li>
          );
        })}
      </ul>
      {!visible.length && <p className={styles.muted}>No projects match this filter yet.</p>}
    </div>
  );
}
