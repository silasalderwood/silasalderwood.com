import type { CSSProperties } from "react";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { CopyEmail } from "@/components/CopyEmail";
import { EngagementTracker } from "@/components/EngagementTracker";
import { HeroName } from "@/components/HeroName";
import { LocalTime } from "@/components/LocalTime";
import { PrincipleFigure } from "@/components/PrincipleFigure";
import { SocialLinkCard } from "@/components/SocialLinkCard";
import { TrackedLink } from "@/components/TrackedLink";
import {
  about,
  changes,
  contact,
  currently,
  incident,
  notes,
  principles,
  projects,
  questions,
  site,
  socialLinks,
} from "@/lib/site";

const vars = (values: Record<string, number | string>) => values as CSSProperties;

const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function About() {
  const total = about.paragraphs.join(" ").split(" ").length;
  let word = 0;

  return (
    <section id="about" className="section">
      <div className="container-page grid items-start gap-x-16 gap-y-8 md:grid-cols-[5fr_7fr]">
        <h2 className="heading md:sticky md:top-[7.5rem]">{about.heading}</h2>
        {/* Words darken as the reading line passes them. */}
        <div data-scene="read" className="reading">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              {paragraph.split(" ").map((text) => {
                const index = word++;
                return (
                  <span key={index} style={vars({ "--i": (index / total).toFixed(3) })}>
                    {text}{" "}
                  </span>
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  if (projects.length === 0) return null;

  return (
    <section id="work" className="section pt-0">
      <div className="container-page">
        <h2 className="heading heading-gap">Work in progress</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project.name}
              className="flex flex-col gap-2 rounded-[0.875rem] border border-line-strong p-6"
            >
              <h3 className="text-[1.375rem] font-medium">{project.name}</h3>
              <p className="text-ink-soft">{project.body}</p>
              <TrackedLink
                href={project.href}
                linkText={project.name}
                className="text-link mt-auto self-start"
              >
                See it on GitHub<span className="sr-only">: {project.name}</span>
              </TrackedLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowIWork() {
  return (
    <section id="how-i-work" className="section pt-0">
      <div className="container-page">
        <h2 className="heading heading-gap">How I work</h2>
        <div>
          {principles.map((principle, index) => (
            <article
              key={principle.title}
              data-scene="enter"
              className="card"
              style={vars({ "--n": index })}
            >
              <div>
                <h3 className="mb-3.5 text-[clamp(1.75rem,3.7vw,3.125rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
                  {principle.title}
                </h3>
                <p>{principle.body}</p>
                <ul
                  aria-label="In practice"
                  className="mt-3 grid gap-1.5 text-[0.9375rem] leading-[1.4] md:mt-5 md:gap-2 md:text-base md:leading-[1.4]"
                >
                  {principle.practice.map((item) => (
                    <li
                      key={item}
                      className="relative pl-6 before:absolute before:left-0 before:top-[0.36em] before:size-2.5 before:bg-current"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <PrincipleFigure index={index} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="before-building" className="section">
      <div className="container-page grid items-start gap-x-16 gap-y-8 md:grid-cols-[5fr_7fr]">
        <div className="grid gap-5 md:sticky md:top-[7.5rem]">
          <h2 className="heading">{questions.heading}</h2>
          <p className="text-ink-soft">{questions.intro}</p>
        </div>
        <ul>
          {questions.items.map(({ question, answer }) => (
            <li key={question} data-scene="enter" className="ruled pb-8 pt-7">
              <h3 className="mb-2.5 text-[clamp(1.5rem,2.6vw,2.125rem)] font-medium leading-[1.06] tracking-[-0.03em]">
                {question}
              </h3>
              <p className="text-lg text-ink-soft">{answer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Incident() {
  return (
    <section id="at-3am" className="section overflow-x-clip bg-wash">
      <div className="container-page">
        <h2 className="heading heading-gap">{incident.heading}</h2>
        <p className="mb-11 max-w-[36em] text-[1.1875rem]">{incident.intro}</p>
        <div aria-hidden="true" className="incident-row mb-4 hidden font-semibold md:grid">
          <span />
          <span>{incident.quietLabel}</span>
          <span>{incident.loudLabel}</span>
        </div>
        <ol>
          {incident.steps.map((step, index) => (
            <li
              key={step.time}
              data-scene="enter"
              className="incident-row mb-9 md:mb-4"
              style={vars({ "--s": index % 2 ? 1 : -1 })}
            >
              <h3 className="self-center text-[1.375rem] font-medium leading-[1.06] tracking-[-0.02em]">
                <time className="mb-1.5 block text-base tracking-normal text-ink-soft">
                  {step.time}
                </time>
                {step.title}
              </h3>
              <p className="incident-quiet">
                <b className="incident-label">{incident.quietLabel}</b> {step.quiet}
              </p>
              <p className="incident-loud">
                <b className="incident-label">{incident.loudLabel}</b> {step.loud}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Notes() {
  return (
    <section id="notes" className="section">
      <div className="container-page">
        <h2 className="heading heading-gap">Notes</h2>
        <ul className="border-b border-line-strong">
          {notes.map((note) => (
            <li key={note.slug} data-scene="enter" className="border-t border-line-strong">
              <Link
                href={`/notes/${note.slug}`}
                className="group grid grid-cols-[minmax(0,1fr)_1.75rem] items-center gap-x-10 gap-y-2.5 py-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)_1.75rem] md:py-[2.125rem]"
              >
                <h3 className="slide-in text-[clamp(1.75rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
                  {note.title}
                </h3>
                <p className="row-start-2 text-ink-soft md:row-start-auto">{note.lead}</p>
                <Arrow className="transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Now() {
  return (
    <section id="now" className="section overflow-x-clip">
      <div
        data-scene="enter"
        className="container-page grid items-center gap-x-16 gap-y-8 md:grid-cols-[5fr_7fr]"
      >
        <div>
          <p className="text-[clamp(4.5rem,13vw,10.5rem)] font-semibold leading-none tracking-[-0.06em]">
            <LocalTime />
          </p>
          <p className="text-ink-soft">Right now in Zug</p>
        </div>
        <div>
          <h2 className="heading mb-6">What I am working on at the moment.</h2>
          <ul>
            {currently.map((item, index) => (
              <li
                key={item}
                className="now-item border-t border-line-strong py-[1.375rem] text-[clamp(1.375rem,2.7vw,2.125rem)] leading-tight tracking-[-0.02em]"
                style={vars({ "--i": index })}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Changes() {
  return (
    <section id="changes" data-scene="pin" className="timeline">
      <div className="timeline-stage">
        <div className="container-page">
          <h2 className="heading mb-3.5">{changes.heading}</h2>
          <p className="text-ink-soft">{changes.intro}</p>
        </div>
        <ol className="timeline-track">
          {changes.items.map((change) => (
            <li key={change.title} className="timeline-item">
              <time dateTime={change.date} className="text-[0.9375rem] text-ink-soft">
                {day.format(new Date(change.date))}
              </time>
              <span className="text-[1.4375rem] font-medium leading-[1.2] tracking-[-0.02em]">
                {change.title}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" data-scene="enter" className="contact">
      <div className="container-page">
        <h2 className="text-[clamp(2.625rem,8.4vw,7.25rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
          {contact.heading.split(" ").map((word, index) => (
            <span key={word}>
              <span className="contact-word" style={vars({ "--i": index, "--r": index % 2 ? 9 : -7 })}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h2>
      </div>
      <div className="container-page">
        <ul className="mb-10 grid gap-x-10 gap-y-5 md:grid-cols-3">
          {contact.reasons.map((reason) => (
            <li key={reason.title}>
              <h3 className="text-[1.3125rem] font-semibold leading-tight tracking-[-0.02em]">{reason.title}</h3>
              <p className="mt-2">{reason.body}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]">
          {site.email && <CopyEmail email={site.email} />}
          {socialLinks.map((link) => (
            <SocialLinkCard key={link.href} link={link} />
          ))}
        </div>
        <p className="mt-7 max-w-[40em]">{contact.note}</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section id="top" data-scene="pin" className="hero">
        <div className="hero-stage">
          <div className="container-page grid gap-[clamp(1.5rem,4vw,3.25rem)]">
            <HeroName />
            <div className="hero-base" aria-hidden="true" />
            <div className="grid items-end gap-x-12 gap-y-6 md:grid-cols-[7fr_5fr]">
              <p className="text-[clamp(1.625rem,3.6vw,2.875rem)] font-medium leading-[1.12] tracking-[-0.03em]">
                {site.tagline.lead}
                <em className="block font-serif text-[1.08em] font-normal leading-[1.1] tracking-[-0.01em] text-ink-soft">
                  {site.tagline.aside}
                </em>
              </p>
              <div>
                <p className="text-ink-soft">{site.intro}</p>
                <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <Link href="#contact" className="button">
                    Get in touch
                  </Link>
                  <Link href="#about" className="text-link">
                    More about me
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <About />
      <Work />
      <HowIWork />
      <Questions />
      <Incident />
      <Notes />
      <Now />
      <Changes />
      <Contact />
      <EngagementTracker contentType="homepage" />
    </main>
  );
}
