import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitectureFlow from "../../components/ArchitectureFlow";
import AskAboutButton from "../../components/AskAboutButton";
import ScreenshotGallery from "../../components/ScreenshotGallery";
import SystemPanel from "../../components/SystemPanel";
import { projects } from "../../data/projects";
import { projectKicker } from "../../data/tech";
import styles from "../../page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const host = project.liveUrl ? new URL(project.liveUrl).host : undefined;

  return (
    <main id="main" className={styles.wrap}>
      <article className={styles.caseStudy}>
        <Link className={styles.backLink} href={`/?project=${project.slug}`}>← All work</Link>

        <header className={styles.caseHeader} data-reveal>
          <p className={styles.kicker}>
            {projectKicker(project)}
          </p>
          <h1 className={styles.caseTitle}>{project.title}</h1>
          <p className={styles.lead}>{project.summary}</p>
          <div className={styles.actions}>
            {project.liveUrl && <a className={styles.button} href={project.liveUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}
            {project.sourceUrl && <a className={styles.buttonGhost} href={project.sourceUrl} target="_blank" rel="noreferrer">Source ↗</a>}
            <AskAboutButton title={project.title} />
          </div>
          {!project.sourceUrl && project.sourceLabel && <p className={styles.privateLabel}>{project.sourceLabel}, so code walkthroughs are available on request.</p>}
          {project.demoNote && <p className={styles.cardNote}>{project.demoNote}</p>}
        </header>

        <div className={styles.caseVisual} data-reveal="scale">
          {project.images?.length
            ? <ScreenshotGallery images={project.images} title={project.title} host={host} sizes="(max-width: 1080px) 100vw, 1040px" eager />
            : <SystemPanel project={project} />}
        </div>

        <div className={styles.caseGrid}>
          <section aria-labelledby="highlights-heading">
            <h2 id="highlights-heading" className={styles.caseHeading}>Engineering highlights</h2>
            <ol className={styles.caseHighlights}>
              {project.highlights.map((point, pointIndex) => (
                <li key={point} data-reveal>
                  <span aria-hidden="true">{String(pointIndex + 1).padStart(2, "0")}</span>
                  <p>{point}</p>
                </li>
              ))}
            </ol>
          </section>

          <aside className={styles.caseAside} data-reveal>
            {project.images?.length ? (
              <section aria-labelledby="architecture-heading">
                <h2 id="architecture-heading" className={styles.caseHeading}>Architecture</h2>
                <ArchitectureFlow parts={project.architecture} vertical label={`${project.title} architecture`} />
              </section>
            ) : null}
            <section aria-labelledby="stack-heading">
              <h2 id="stack-heading" className={styles.caseHeading}>Stack</h2>
              <ul className={styles.tags}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </section>
          </aside>
        </div>

        <nav className={styles.caseNav} aria-label="More case studies" data-reveal>
          <Link href={`/projects/${previous.slug}`}>
            <span>Previous</span>
            {previous.title}
          </Link>
          <Link href={`/projects/${next.slug}`}>
            <span>Next</span>
            {next.title}
          </Link>
        </nav>
      </article>
    </main>
  );
}
