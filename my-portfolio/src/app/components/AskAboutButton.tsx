"use client";

import { askPortfolio } from "@/src/lib/portfolio-events";
import styles from "../page.module.css";

export default function AskAboutButton({ title }: { title: string }) {
  return (
    <button type="button" className={styles.buttonGhost} onClick={() => askPortfolio(`Tell me more about ${title}.`)}>
      Ask AI about this
    </button>
  );
}
