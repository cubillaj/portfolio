export const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}if(window.IntersectionObserver&&!(window.CSS&&CSS.supports("animation-timeline: view()"))&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("reveal-ready");`;

const REVEAL_MS = 550;

type Origin = { x: number; y: number };
type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

function applyTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    window.localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}

export function toggleTheme(origin?: Origin) {
  const root = document.documentElement;
  const doc = document as ViewTransitionDocument;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!doc.startViewTransition || reduceMotion) {
    applyTheme();
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.classList.add("theme-switching");
  const transition = doc.startViewTransition(applyTheme);

  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: REVEAL_MS, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});

  transition.finished.finally(() => root.classList.remove("theme-switching"));
}
