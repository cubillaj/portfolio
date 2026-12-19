export const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}if(window.IntersectionObserver&&!(window.CSS&&CSS.supports("animation-timeline: view()"))&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("reveal-ready");`;

export function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    window.localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}
