import { projects } from "../../data/projects";
import { site } from "../../data/site";
import { ogSize, renderOg } from "../../og";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug) ?? projects[0];
  return renderOg({
    kicker: `Case study · ${project.statusLabel} · ${site.name}`,
    title: project.title,
    body: project.summary,
    chips: project.tags,
  });
}
