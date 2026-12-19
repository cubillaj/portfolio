import ContactForm from "./components/ContactForm";
import FeaturedProject from "./components/FeaturedProject";
import HeroAsk from "./components/HeroAsk";
import ProjectExplorer from "./components/ProjectExplorer";
import ProjectFocus from "./components/ProjectFocus";
import SkillMatrix from "./components/SkillMatrix";
import { education } from "./data/education";
import { experience, skillGroups } from "./data/profile";
import { projects } from "./data/projects";
import { site } from "./data/site";
import styles from "./page.module.css";

const featured = projects.filter((project) => project.featured);
const publicSector = projects.filter((project) => project.categories.includes("Public sector")).length;
const payments = projects.filter((project) => project.categories.includes("Payments")).length;

const proof = [
  { value: String(projects.length), label: "systems shipped" },
  { value: String(publicSector), label: "public-sector & civic builds" },
  { value: String(payments), label: "Stripe & PayMongo integrations" },
  { value: "7", label: "university campuses on one hiring platform" },
];

export default function Home() {
  return (
    <main id="main" className={styles.wrap}>
      <header id="top" className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow} data-reveal>{site.name} · {site.role}</p>
          <h1 className={styles.heroTitle} data-reveal>
            I build the systems behind <em>payments</em>, <em>records</em> and <em>real-time</em> operations.
          </h1>
          <p className={styles.lead} data-reveal>
            Where a bug costs money or trust: escrow and webhook flows, live auctions, and reporting tools for
            government offices and a seven-campus state university.
          </p>
          <div className={styles.actions} data-reveal>
            <a className={styles.button} href="#projects">See the work</a>
            {site.resumeUrl && <a className={styles.buttonGhost} href={site.resumeUrl} target="_blank" rel="noreferrer">Résumé ↓</a>}
            <a className={styles.buttonGhost} href="#contact">Get in touch</a>
          </div>
        </div>
        <HeroAsk />
      </header>

      <dl className={styles.proof}>
        {proof.map((item) => (
          <div key={item.label} data-reveal>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>

      <section id="projects" className={styles.section} aria-labelledby="projects-heading">
        <div className={styles.sectionHead} data-reveal>
          <h2 id="projects-heading" className={styles.sectionTitle}>Selected work</h2>
          <p className={styles.sectionLead}>Three case studies in depth, then everything else, filterable by the kind of problem.</p>
        </div>
        <div className={styles.featuredList}>
          {featured.map((project) => <FeaturedProject key={project.slug} project={project} />)}
        </div>
        <ProjectExplorer projects={projects} />
        <ProjectFocus />
      </section>

      <section id="experience" className={styles.section} aria-labelledby="experience-heading">
        <div className={styles.sectionHead} data-reveal>
          <h2 id="experience-heading" className={styles.sectionTitle}>Experience</h2>
        </div>
        <ol className={styles.timeline}>
          {experience.map((item) => (
            <li key={item.role} className={styles.timelineItem} data-reveal>
              <p className={styles.timelineDate}>{item.context}</p>
              <div>
                <h3 className={styles.rowTitle}>{item.role}</h3>
                <p className={styles.muted}>{item.company}</p>
                <ul className={styles.bullets}>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" className={styles.section} aria-labelledby="skills-heading">
        <div className={styles.sectionHead} data-reveal>
          <h2 id="skills-heading" className={styles.sectionTitle}>Skills</h2>
          <p className={styles.sectionLead}>Click any skill to see the projects that use it.</p>
        </div>
        <SkillMatrix groups={skillGroups} projects={projects} />
      </section>

      <section id="education" className={styles.section} aria-labelledby="education-heading">
        <div className={styles.sectionHead} data-reveal>
          <h2 id="education-heading" className={styles.sectionTitle}>Education</h2>
        </div>
        <article className={styles.eduCard} data-reveal>
          <p className={styles.timelineDate}>{education.year}</p>
          <div>
            <h3 className={styles.rowTitle}>{education.degree}</h3>
            <p className={styles.muted}>{education.institution} · {education.campus}</p>
            <ul className={styles.tags}>{education.subjects.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </article>
      </section>

      <section id="contact" className={`${styles.section} ${styles.contactSection}`} aria-labelledby="contact-heading">
        <div className={styles.contactPanel} data-reveal="scale">
          <div className={styles.contactCopy}>
            <h2 id="contact-heading" className={styles.contactTitle}>Have a system that can&apos;t go wrong?</h2>
            <p className={styles.muted}>{site.availability}. I usually reply within 1–2 days.</p>
            <ul className={styles.contactLinks}>
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.resumeUrl && <li><a href={site.resumeUrl} target="_blank" rel="noreferrer">Résumé ↓</a></li>}
              <li><a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
              <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
