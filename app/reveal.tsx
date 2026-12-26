"use client";

import { useEffect } from "react";

const targets = "section:not(.hero) :is(.tag, h2, .proj, .graph, .log li, .skill, .contact .ascii, .contact p, .soc)";

// Plays each element's entrance once, when it scrolls into view. Elements are hidden
// from here, not in the HTML, so the page is complete without JavaScript.
export default function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -40px" },
    );
    for (const el of document.querySelectorAll<HTMLElement>(targets)) {
      if (el.getBoundingClientRect().top < innerHeight) continue; // already on screen
      el.dataset.reveal = "wait";
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}
