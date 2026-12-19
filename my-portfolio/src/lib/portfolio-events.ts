export const ASK_EVENT = "portfolio:ask";
export const FILTER_EVENT = "portfolio:filter-tech";
export const PALETTE_EVENT = "portfolio:open-palette";

export type AskDetail = { prompt?: string };
export type FilterDetail = { tech: string };

export function askPortfolio(prompt?: string) {
  window.dispatchEvent(new CustomEvent<AskDetail>(ASK_EVENT, { detail: { prompt } }));
}

export function filterWorkByTech(tech: string) {
  window.dispatchEvent(new CustomEvent<FilterDetail>(FILTER_EVENT, { detail: { tech } }));
}

export function openPalette() {
  window.dispatchEvent(new Event(PALETTE_EVENT));
}

export function cloudinaryUrl(src: string, width: number) {
  const marker = "/image/upload/";
  if (!src.includes("res.cloudinary.com") || !src.includes(marker)) return src;
  return src.replace(marker, `${marker}f_auto,q_auto,w_${width},c_limit/`);
}

export function cloudinarySrcSet(src: string, widths: number[]) {
  return widths.map((width) => `${cloudinaryUrl(src, width)} ${width}w`).join(", ");
}
