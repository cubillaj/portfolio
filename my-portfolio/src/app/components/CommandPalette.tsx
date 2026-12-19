"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { askPortfolio, PALETTE_EVENT } from "@/src/lib/portfolio-events";
import { toggleTheme } from "@/src/lib/theme";
import styles from "../page.module.css";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };
type Props = { projects: { slug: string; title: string; statusLabel: string }[]; links: { github: string; linkedin: string; email?: string; resumeUrl?: string } };

const sections = ["Projects", "Experience", "Skills", "Education", "Contact"];

export default function CommandPalette({ projects, links }: Props) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const lastPointer = useRef<{ x: number; y: number } | null>(null);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    const open = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");
    return [
      { id: "ask", group: "Actions", label: "Ask the portfolio assistant", hint: "AI", run: () => askPortfolio() },
      { id: "theme", group: "Actions", label: "Toggle light / dark theme", run: toggleTheme },
      ...(links.resumeUrl ? [{ id: "resume", group: "Actions", label: "Download résumé", run: open(links.resumeUrl) }] : []),
      ...(links.email ? [{ id: "email", group: "Actions", label: `Email ${links.email}`, run: () => { window.location.href = `mailto:${links.email}`; } }] : []),
      ...sections.map((section) => ({ id: `s-${section}`, group: "Go to", label: section, run: go(`/#${section.toLowerCase()}`) })),
      ...projects.map((project) => ({ id: `p-${project.slug}`, group: "Case studies", label: project.title, hint: project.statusLabel, run: go(`/projects/${project.slug}`) })),
      { id: "github", group: "Links", label: "GitHub", hint: "↗", run: open(links.github) },
      { id: "linkedin", group: "Links", label: "LinkedIn", hint: "↗", run: open(links.linkedin) },
    ];
  }, [router, projects, links]);

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((item) => terms.every((term) => `${item.label} ${item.group} ${item.hint ?? ""}`.toLowerCase().includes(term)));
  }, [items, query]);

  useEffect(() => {
    const show = () => {
      setQuery("");
      setActive(0);
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) dialogRef.current.close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, show);
    };
  }, []);

  useEffect(() => {
    const option = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    const target = active === 0 ? listRef.current?.firstElementChild : option?.closest("li");
    (target as HTMLElement | null | undefined)?.scrollIntoView({ block: "nearest" });
  }, [active, filtered]);

  const hoverItem = (index: number) => (event: PointerEvent<HTMLDivElement>) => {
    const previous = lastPointer.current;
    lastPointer.current = { x: event.clientX, y: event.clientY };
    if (previous && previous.x === event.clientX && previous.y === event.clientY) return;
    setActive(index);
  };

  const run = (item?: Item) => {
    if (!item) return;
    dialogRef.current?.close();
    item.run();
  };

  const onInputKey = (event: KeyboardEvent<HTMLInputElement>) => {
    const count = filtered.length;
    if (!count) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (index + 1) % count);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (index - 1 + count) % count);
    } else if (event.key === "Home" || event.key === "PageUp") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End" || event.key === "PageDown") {
      event.preventDefault();
      setActive(count - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(filtered[active]);
    }
  };

  let lastGroup = "";

  return (
    <dialog ref={dialogRef} className={styles.palette} aria-label="Command palette"
      onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
      <div className={styles.paletteBox}>
        <input className={styles.paletteInput} value={query} autoFocus placeholder="Search projects, sections, actions…"
          role="combobox" aria-expanded="true" aria-controls="palette-list"
          aria-activedescendant={filtered[active] ? `palette-${filtered[active].id}` : undefined}
          onChange={(event) => { setQuery(event.target.value); setActive(0); }} onKeyDown={onInputKey} />
        <ul id="palette-list" ref={listRef} role="listbox" className={styles.paletteList}>
          {filtered.map((item, index) => {
            const heading = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {heading && <p className={styles.paletteGroup} aria-hidden="true">{heading}</p>}
                <div id={`palette-${item.id}`} role="option" aria-selected={index === active}
                  className={styles.paletteItem} data-index={index} onPointerMove={hoverItem(index)} onClick={() => run(item)}>
                  <span>{item.label}</span>
                  {item.hint && <kbd>{item.hint}</kbd>}
                </div>
              </li>
            );
          })}
          {!filtered.length && <li className={styles.paletteEmpty}>No results for “{query}”</li>}
        </ul>
        <p className={styles.paletteFooter}><kbd>↑</kbd><kbd>↓</kbd> navigate <kbd>↵</kbd> open <kbd>esc</kbd> close</p>
      </div>
    </dialog>
  );
}
