"use client";

import { useEffect } from "react";

export default function ProjectFocus() {
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("project");
    if (!slug) return;
    const target = document.getElementById(slug);
    if (!target?.hasAttribute("data-project")) return;
    target.dataset.highlighted = "true";
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    const timer = window.setTimeout(() => delete target.dataset.highlighted, 4000);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
