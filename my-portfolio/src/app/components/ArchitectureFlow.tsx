import styles from "../page.module.css";

export default function ArchitectureFlow({ parts, vertical = false, label }: { parts: string[]; vertical?: boolean; label: string }) {
  return (
    <ol className={vertical ? styles.flowVertical : styles.flow} aria-label={label}>
      {parts.map((part) => (
        <li key={part}>
          {part}
        </li>
      ))}
    </ol>
  );
}
