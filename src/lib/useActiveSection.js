"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-spy over the `[data-section]` landmarks the home page emits.
 *
 * Returns the id of the section currently owning the viewport, or null on
 * routes that have none (the archive, a case study, the 404). Both the header
 * nav and the status bar read it, so the two chrome layers can never disagree
 * about where you are.
 *
 * The threshold band is deliberately narrow and high on the screen: a section
 * becomes "active" when its top third crosses the header, which is where a
 * reader considers themselves to be - not when it happens to cover 50% of a
 * viewport it is far taller than.
 */
export function useActiveSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-section]"));
    if (sections.length === 0) return;

    const visible = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute("data-section");
          if (entry.isIntersecting) visible.set(id, entry.boundingClientRect.top);
          else visible.delete(id);
        }
        // Topmost intersecting section wins, so scrolling up and down through
        // the same boundary resolves to the same answer.
        const top = [...visible.entries()].sort((a, b) => a[1] - b[1])[0];
        setActive(top ? top[0] : null);
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return active;
}
