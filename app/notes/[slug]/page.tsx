import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EngagementTracker } from "@/components/EngagementTracker";
import { notes, site } from "@/lib/site";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const note = notes.find(({ slug }) => slug === params.slug);
  if (!note) return {};

  return {
    title: note.title,
    description: note.lead,
    alternates: { canonical: `/notes/${note.slug}` },
    openGraph: {
      type: "article",
      locale: site.locale,
      url: `/notes/${note.slug}`,
      siteName: site.name,
      title: note.title,
      description: note.lead,
      images: "/opengraph-image",
    },
    twitter: {
      card: "summary_large_image",
      title: note.title,
      description: note.lead,
      creator: "@silasalderwood",
    },
  };
}

export default function NotePage({ params }: Props) {
  const index = notes.findIndex(({ slug }) => slug === params.slug);
  if (index < 0) notFound();

  const note = notes[index];
  const next = notes[(index + 1) % notes.length];

  return (
    <main id="main" tabIndex={-1}>
      <article className="container-page min-h-[calc(100svh-var(--header))] pb-[clamp(4rem,9vw,8rem)] pt-[clamp(2rem,6vw,5.5rem)]">
        <Link href="/#notes" className="text-link">
          All notes
        </Link>
        <h1 className="mb-8 mt-5 max-w-[12em] text-[clamp(2.5rem,7.2vw,6.5rem)] font-medium leading-[1.06] tracking-[-0.03em]">
          {note.title}
        </h1>
        <p className="max-w-[27em] text-[clamp(1.375rem,2.5vw,2rem)] leading-[1.35] tracking-[-0.015em]">
          {note.lead}
        </p>
        <div className="mt-10 grid max-w-[36em] gap-[1.1em] text-[1.1875rem] leading-[1.65]">
          {note.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Link
          href={`/notes/${next.slug}`}
          className="group mt-16 grid max-w-[42.75rem] gap-1 border-t border-line-strong pt-[1.375rem]"
        >
          <span className="text-[0.9375rem] text-ink-soft">Next note</span>
          <strong className="text-2xl font-semibold leading-tight tracking-[-0.02em] underline-offset-4 group-hover:underline">
            {next.title}
          </strong>
        </Link>
      </article>
      <EngagementTracker contentType="note" />
    </main>
  );
}
