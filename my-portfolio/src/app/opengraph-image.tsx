import { site } from "./data/site";
import { ogSize, renderOg } from "./og";

export const alt = `${site.name}, ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    kicker: `${site.name} · ${site.role}`,
    title: "Systems behind payments, records and real-time operations.",
    body: site.description,
    chips: ["TypeScript", "React", "Node.js", "PostgreSQL", "Redis", "Stripe"],
  });
}
