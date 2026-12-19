"use client";

import { useEffect } from "react";

const STAGGER_MS = 90;
const MAX_STAGGER_MS = 450;
const DURATION_MS = 900;

export default function ScrollReveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("reveal-ready")) return;

    const intersection = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

      visible.forEach((element, index) => {
        const delay = Math.min(index * STAGGER_MS, MAX_STAGGER_MS);
        element.style.setProperty("--reveal-delay", `${delay}ms`);
        element.dataset.shown = "";
        intersection.unobserve(element);
        window.setTimeout(() => {
          element.dataset.revealDone = "";
          element.style.removeProperty("--reveal-delay");
        }, delay + DURATION_MS);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });

    const observe = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])").forEach((element) => intersection.observe(element));
    };

    observe(document);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-reveal]:not([data-shown])")) intersection.observe(node);
          observe(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      intersection.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
