import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="container-page grid min-h-[calc(100svh-var(--header)-6rem)] content-center justify-items-start gap-5"
    >
      <h1 className="text-[clamp(2.5rem,8vw,5.5rem)] font-medium leading-[1.06] tracking-[-0.03em]">
        This page isn&apos;t here.
      </h1>
      <p className="text-ink-soft">
        The address may be mistyped. Everything else is where it was left.
      </p>
      <Link href="/" className="button">
        Go to the start
      </Link>
    </main>
  );
}
