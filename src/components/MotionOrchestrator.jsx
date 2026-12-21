import { useEffect } from "react";

/**
 * Adds scroll-triggered reveals and staggered card entrances without coupling
 * animation logic to individual page sections. All effects are CSS-driven and
 * automatically disabled for users who prefer reduced motion.
 */
export default function MotionOrchestrator() {
  useEffect(() => {
    const root = document.querySelector("main");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(root.querySelectorAll("section:not(.hero-stage)"));
    sections.forEach((section, sectionIndex) => {
      section.classList.add("cypher-scroll-reveal");
      section.classList.add(sectionIndex % 2 === 0 ? "cypher-slide-up" : "cypher-slide-up-soft");

      const groups = section.querySelectorAll(".grid");
      groups.forEach((group) => {
        const items = Array.from(group.children).filter((item) => item.nodeType === 1);
        if (items.length < 2) return;
        group.classList.add("cypher-cascade");
        items.forEach((item, index) => {
          item.classList.add("cypher-cascade-item");
          item.style.setProperty("--cascade-index", String(Math.min(index, 8)));
        });
      });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("cypher-is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
