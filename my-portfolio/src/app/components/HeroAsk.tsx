"use client";

import { useState, type FormEvent } from "react";
import { askPortfolio } from "@/src/lib/portfolio-events";
import styles from "../page.module.css";

const suggestions = [
  "What's the hardest problem Joshua has solved?",
  "What did Joshua build for BJMP Region III?",
  "Which projects were built for the public sector?",
];

export default function HeroAsk() {
  const [draft, setDraft] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim()) return;
    askPortfolio(draft.trim());
    setDraft("");
  };

  return (
    <div className={styles.ask} data-reveal="scale">
      <div className={styles.askHead}>
        <h2>Ask about my work</h2>
        <p>An assistant that answers from this portfolio.</p>
      </div>
      <ul className={styles.askList}>
        {suggestions.map((suggestion) => (
          <li key={suggestion}>
            <button type="button" onClick={() => askPortfolio(suggestion)}>
              {suggestion}
              <span aria-hidden="true">→</span>
            </button>
          </li>
        ))}
      </ul>
      <form className={styles.askForm} onSubmit={submit}>
        <label htmlFor="hero-ask" className={styles.srOnly}>Ask the portfolio assistant</label>
        <input id="hero-ask" value={draft} onChange={(event) => setDraft(event.target.value)}
          placeholder="Or type your own question" maxLength={2000} autoComplete="off" />
        <button type="submit" className={styles.button} disabled={!draft.trim()}>Ask</button>
      </form>
    </div>
  );
}
