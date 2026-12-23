"use client";

import { useEffect } from "react";

/**
 * Fades elements marked `data-reveal` up into view the first time they are scrolled to.
 * Content is never hidden without JavaScript or for people who ask for reduced motion, and
 * anything already on screen when the page loads stays as it is (no flash).
 */
export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const show = (el: Element) => el.setAttribute("data-revealed", "");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of document.querySelectorAll("[data-reveal]")) {
      if (el.getBoundingClientRect().top < window.innerHeight) show(el);
      else io.observe(el);
    }
    document.documentElement.dataset.revealReady = "";

    // Pages opened later (client-side navigation) add new elements.
    const mo = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof Element)) continue;
          const found = node.matches("[data-reveal]") ? [node] : [];
          for (const el of [...found, ...node.querySelectorAll("[data-reveal]")]) {
            if (!el.hasAttribute("data-revealed")) io.observe(el);
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      delete document.documentElement.dataset.revealReady;
    };
  }, []);

  return null;
}
