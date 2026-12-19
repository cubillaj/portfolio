import type { Project } from "../data/projects";
import styles from "../page.module.css";

export default function SystemPanel({ project }: { project: Project }) {
  return (
    <div className={styles.systemPanel} aria-hidden="true">
      <div className={styles.systemPanelBar}>
        <i /><i /><i />
        <span>{project.slug}.system</span>
      </div>
      <div className={styles.systemPanelBody}>
        {project.architecture.map((part, index) => (
          <div key={part} className={styles.systemNode} style={{ "--i": index } as React.CSSProperties}>
            {part}
          </div>
        ))}
      </div>
    </div>
  );
}
