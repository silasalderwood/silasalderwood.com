"use client";

import Link from "next/link";
import { useActiveSection } from "@/hooks/useActiveSection";
import { sections } from "@/lib/site";

/** Phone navigation: every section within reach of a thumb. */
export function SectionTabs() {
  const active = useActiveSection();

  return (
    <nav
      aria-label="Sections"
      className="sticky bottom-0 z-30 flex overflow-x-auto border-t border-line-strong bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {sections.map(({ id, label }) => (
        <Link
          key={id}
          href={`/#${id}`}
          aria-current={active === id ? "true" : undefined}
          className="grid min-h-[3.625rem] flex-[1_0_auto] place-items-center border-t-[3px] border-transparent px-[0.5625rem] text-sm text-ink-soft aria-[current=true]:border-accent aria-[current=true]:font-bold aria-[current=true]:text-ink"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
