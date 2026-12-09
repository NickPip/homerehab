"use client";

import { useEffect, useState } from "react";

/**
 * Homepage sections with an entry in the header menu, in page order. Only these are tracked:
 * tracking one without a link leaves the header underline anchored to nothing.
 */
export const NAV_SECTIONS = ["services", "specialist", "coverage", "faq"] as const;
export type NavSection = (typeof NAV_SECTIONS)[number];

/** The menu section under a line one third down the viewport, or null between/outside them. */
export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<NavSection | null>(null);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight / 3;
      const current = NAV_SECTIONS.find((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect !== undefined && rect.top <= line && rect.bottom > line;
      });
      setActiveSection(current ?? null);
    };

    // Coalesce scroll work into one frame: reading layout on every scroll event forces a
    // synchronous reflow dozens of times per second.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return activeSection;
}
