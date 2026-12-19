"use client";

import type { Project } from "../data/projects";
import { projectsUsing } from "../data/tech";
import { filterWorkByTech } from "@/src/lib/portfolio-events";
import styles from "../page.module.css";

type Group = { label: string; items: string[] };

export default function SkillMatrix({ groups, projects }: { groups: Group[]; projects: Project[] }) {
  return (
    <dl className={styles.skillList}>
      {groups.map((group) => (
        <div key={group.label} className={styles.skillLine} data-reveal>
          <dt>{group.label}</dt>
          <dd>
            <ul>
              {group.items.map((skill) => {
                const used = projectsUsing(projects, skill);
                return (
                  <li key={skill}>
                    {used.length ? (
                      <button type="button" onClick={() => filterWorkByTech(skill)}
                        title={`Used in ${used.map((project) => project.title).join(", ")}`}>
                        {skill}
                      </button>
                    ) : (
                      <span>{skill}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
