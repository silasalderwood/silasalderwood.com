"use client";

import Link from "next/link";
import { LocalTime } from "@/components/LocalTime";
import { useActiveSection } from "@/hooks/useActiveSection";
import { sections, site } from "@/lib/site";

export function SiteHeader() {
  const active = useActiveSection();

  return (
    <header className="sticky top-0 z-30 border-b bg-paper">
      <div className="container-page flex min-h-[calc(var(--header)-1px)] items-center gap-3 whitespace-nowrap lg:gap-5">
        <Link
          href="/#top"
          className="mr-auto inline-flex min-h-11 items-center font-semibold tracking-[-0.02em]"
        >
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden gap-0.5 md:flex">
          {sections
            .filter(({ id }) => id !== "contact")
            .map(({ id, label }) => (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? "true" : undefined}
                className="flex min-h-11 items-center rounded-[9px] px-3.5 text-[0.9375rem] text-ink-soft transition-colors duration-300 hover:text-ink aria-[current=true]:bg-ink aria-[current=true]:text-paper"
              >
                {label}
              </Link>
            ))}
        </nav>

        <span className="text-[0.9375rem] text-ink-soft md:hidden lg:inline">
          Zug <LocalTime />
        </span>
        <Link href="/#contact" className="button hidden min-h-11 px-[1.125rem] text-[0.9375rem] md:inline-flex">
          Get in touch
        </Link>
      </div>
    </header>
  );
}
