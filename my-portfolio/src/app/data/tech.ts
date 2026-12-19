import type { Project } from "./projects";

const aliases: Record<string, string[]> = {
  "Node.js": ["Node.js", "Express.js", "Express"],
  "Express.js": ["Express.js", "Express"],
  "Prisma ORM": ["Prisma ORM", "Prisma"],
  "AWS S3": ["AWS S3", "Amazon S3"],
  "JWT & Session Auth": ["JWT", "NextAuth.js"],
  "Django REST Framework": ["Django REST Framework"],
  "REST APIs": ["Express.js", "Express", "Django REST Framework"],
  Python: ["Django REST Framework"],
};

const javascriptRuntimes = ["React", "Next.js", "Node.js", "Express.js", "Express"];

export function usesTech(project: Project, tech: string) {
  if (tech === "JavaScript") {
    return !project.tags.includes("TypeScript") && project.tags.some((tag) => javascriptRuntimes.includes(tag));
  }
  const names = aliases[tech] ?? [tech];
  return project.tags.some((tag) => names.includes(tag)) || project.architecture.some((part) => part.includes(tech));
}

export function projectsUsing(projects: Project[], tech: string) {
  return projects.filter((project) => usesTech(project, tech));
}

export function projectKicker(project: Project) {
  return [...new Set([project.statusLabel, ...project.categories])].join(" · ");
}
