import Link from "next/link";
import type { Project } from "../data/projects";
import { projectKicker } from "../data/tech";
import styles from "../page.module.css";
import ArchitectureFlow from "./ArchitectureFlow";
import ScreenshotGallery from "./ScreenshotGallery";
import SystemPanel from "./SystemPanel";

export default function FeaturedProject({ project }: { project: Project }) {
  const host = project.liveUrl ? new URL(project.liveUrl).host : undefined;
  const [hardPart, ...otherHighlights] = project.highlights;

  return (
    <article id={project.slug} className={styles.featured} data-project data-reveal>
      <div className={styles.featuredVisual}>
        {project.images?.length
          ? <ScreenshotGallery images={project.images} title={project.title} host={host}
              sizes="(max-width: 960px) 100vw, 560px" />
          : <SystemPanel project={project} />}
      </div>

      <div className={styles.featuredBody}>
        <p className={styles.kicker}>
          {projectKicker(project)}
        </p>
        <h3 className={styles.featuredTitle}>
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className={styles.featuredSummary}>{project.summary}</p>

        <div className={styles.hardPart}>
          <p className={styles.hardPartLabel}>The hard part</p>
          <p>{hardPart}</p>
        </div>

        <ul className={styles.checks}>
          {otherHighlights.map((point) => <li key={point}>{point}</li>)}
        </ul>

        {project.images?.length ? <ArchitectureFlow parts={project.architecture} label={`${project.title} architecture`} /> : null}

        <div className={styles.featuredLinks}>
          <Link className={styles.button} href={`/projects/${project.slug}`}>Read case study</Link>
          {project.liveUrl && <a className={styles.textLink} href={project.liveUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}
          {project.sourceUrl
            ? <a className={styles.textLink} href={project.sourceUrl} target="_blank" rel="noreferrer">Source ↗</a>
            : project.sourceLabel && <span className={styles.privateLabel}>{project.sourceLabel}</span>}
        </div>
      </div>
    </article>
  );
}
