"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/**
 * Reads the scroll position once per frame and writes how far along each
 * [data-scene] is, from 0 to 1, as --p. The CSS in globals.css does the rest.
 *
 * - pin: how far a tall section has scrolled past its sticky child
 * - enter: how far an element has come up from the bottom of the window
 * - read: how far a block of text has passed the reading line
 *
 * Without this script, or with reduced motion, --p stays at 1: settled.
 */
export function ScrollScenes() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    let frame = 0;

    const progress = (element: HTMLElement) => {
      const height = window.innerHeight;
      const { top } = element.getBoundingClientRect();

      switch (element.dataset.scene) {
        case "pin": {
          const child = element.firstElementChild as HTMLElement;
          const travel = element.offsetHeight - child.offsetHeight;
          const offset = parseFloat(getComputedStyle(child).top) || 0;
          return travel > 1 ? (offset - top) / travel : 1;
        }
        case "read":
          return (height * 0.8 - top) / (element.offsetHeight + height * 0.3);
        default:
          return (height - top) / (height * 0.88);
      }
    };

    const update = () => {
      frame = 0;
      if (reduced.matches) return;
      // Measure everything first, then write, so the page is laid out once.
      const values = scenes.map((scene) => clamp(progress(scene)).toFixed(4));
      scenes.forEach((scene, index) => scene.style.setProperty("--p", values[index]));
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduced.addEventListener("change", request);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduced.removeEventListener("change", request);
    };
  }, [pathname]);

  return null;
}
