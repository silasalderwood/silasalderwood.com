import Link from "next/link";
import { LocalTime } from "@/components/LocalTime";
import { site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="container-page flex flex-wrap items-center justify-between gap-x-7 gap-y-1 py-5 text-[0.9375rem] text-ink-soft">
      <span>
        © {year} {site.name}
      </span>
      <span>
        {site.location}, <LocalTime />
      </span>
      <span>Built with Next.js &amp; Tailwind</span>
      <Link href="/#top" className="inline-flex min-h-11 items-center hover:text-ink">
        Back to top
      </Link>
    </footer>
  );
}
