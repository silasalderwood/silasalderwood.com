"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { sections } from "@/lib/site";

/**
 * The id of the section being read, or null above the first one.
 */
export function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname.startsWith("/notes") ? "notes" : null);
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && (atEnd || element.getBoundingClientRect().top <= line);
      });
      setActive(passed.length > 0 ? passed[passed.length - 1].id : null);
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [pathname]);

  return active;
}
