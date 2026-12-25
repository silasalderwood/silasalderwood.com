/**
 * Single source of truth for the content of the site.
 * Edit this file to update copy, links and metadata, no component changes needed.
 */

export const site = {
  name: "Silas Alderwood",
  title: "Silas Alderwood, Systems Engineer",
  description:
    "Silas Alderwood, systems engineer at Forgevine in Zug, Switzerland. Builds software that behaves the way you left it.",
  url: "https://www.silasalderwood.com",
  locale: "en",
  location: "Zug, Switzerland",
  timezone: "Europe/Zurich",
  coordinates: "47.17° N · 8.52° E",
  tagline: { lead: "Architecting immutable systems.", aside: "Probably nothing." },
  intro:
    "I build software that does not change under you, and the plumbing that keeps it standing. Currently at Forgevine, working from Zug, Switzerland.",
  role: "Systems engineer",
  company: "Forgevine",
  /**
   * Leave empty to hide the email row in the contact section.
   */
  email: "",
} as const;

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  /** Short description of what lives there. */
  note: string;
};

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    handle: "@silasalderwood",
    href: "https://github.com/silasalderwood",
    note: "Source, small programs, experiments.",
  },
  {
    label: "X",
    handle: "@silasalderwood",
    href: "https://x.com/silasalderwood",
    note: "Short notes on systems and tooling.",
  },
];

export const about = {
  heading: "Most things I build are meant to stay put.",
  paragraphs: [
    "I work at Forgevine, where I spend most of my time on systems that should not change underneath you. State gets decided once, the boundaries are explicit, and nothing quietly rewrites itself later. It sounds fussy until something breaks at 3am and you can still tell exactly what happened.",
    "A lot of it happens before anything gets built, while the shape of the data is still being decided. Get that wrong and everything above it is standing on sand. Get it right and the rest is mostly unglamorous plumbing, which is exactly how I like it.",
  ],
};

export const currently = [
  "At Forgevine, on systems that stay put.",
  "Small programs, sharp edges, boring tools.",
  "In Zug, Switzerland, on GMT+1.",
];

export type Principle = {
  title: string;
  body: string;
  /** What it looks like in practice. */
  practice: string[];
};

export const principles: Principle[] = [
  {
    title: "State is decided once",
    body: "If a value can change, it should change out loud, in one place, for a reason. Quiet mutation is where the 3am bugs come from.",
    practice: [
      "One owner for each value, and everyone else asks for it.",
      "A correction is a new record beside the old one.",
      "Every change carries who, when and why.",
    ],
  },
  {
    title: "Small programs, honest tools",
    body: "A tool that does one thing well is worth more than one that does everything badly. The same goes for a service, a schema, a script. Small and honest beats big and clever.",
    practice: [
      "If the description needs an “and”, it may be two tools.",
      "Fail early, and say what was wrong with the input.",
      "Plain text in, plain text out, until there is a reason not to.",
    ],
  },
  {
    title: "Boring is a feature",
    body: "The interesting parts should be few and deliberate. Everything else can be predictable, boring and fast.",
    practice: [
      "Use the database the team can already repair.",
      "Spend novelty on the one part that needs it.",
      "If a release feels exciting, find out why.",
    ],
  },
];

export type Project = { name: string; body: string; href: string };

/** Leave empty to hide the Work section and its links. */
export const projects: Project[] = [
  {
    name: "ethos.c",
    body: "A program in C. The repository opened in December 2025 and there is no code in it yet.",
    href: "https://github.com/silasalderwood/ethos.c",
  },
  {
    name: "vectra.c",
    body: "Also in C, opened the same afternoon. The name is settled. The rest is still being decided.",
    href: "https://github.com/silasalderwood/vectra.c",
  },
];

export const questions = {
  heading: "What I ask before anything gets built",
  intro: "Most of these are uncomfortable to answer. They are cheaper to answer now than after the first migration.",
  items: [
    {
      question: "What is this a record of?",
      answer: "Name the real thing each row stands for. If two people name different things, that is two tables.",
    },
    {
      question: "Who is allowed to change it?",
      answer: "One writer is easy to reason about. Two need a rule, written down before the second one exists.",
    },
    {
      question: "What must always be true?",
      answer: "Put it in the schema, where it is enforced. A comment only asks nicely.",
    },
    {
      question: "What happens if it arrives twice?",
      answer: "It will. The second copy should change nothing.",
    },
    {
      question: "Can we say what it was last Tuesday?",
      answer: "If somebody will ever ask, keep the history from the first day. It cannot be added backwards.",
    },
    {
      question: "How does it get deleted?",
      answer: "Everything ends eventually. Decide who does it, and what is allowed to still point at it.",
    },
  ],
};

/** The same invented incident, told for two ways of storing the value. */
export const incident = {
  heading: "The same fault, twice",
  intro: "A made-up fault: a customer’s limit reads 50 and should read 500. Only the way the value was stored is different.",
  quietLabel: "It changed quietly",
  loudLabel: "It changed out loud",
  steps: [
    {
      time: "02:58",
      title: "The alert",
      quiet: "The limit is 50. That is all the table knows.",
      loud: "The limit is 50. The record before it says 500.",
    },
    {
      time: "03:04",
      title: "What changed?",
      quiet: "Four services can write to that row. Any of them could have.",
      loud: "One record, written at 02:41 by the import job.",
    },
    {
      time: "03:15",
      title: "Who else is affected?",
      quiet: "Compare last night’s backup with today, and hope nothing else moved.",
      loud: "List every record that import wrote. There are twelve.",
    },
    {
      time: "03:20",
      title: "The fix",
      quiet: "Set it to 500 by hand. The evidence goes with it.",
      loud: "Add twelve corrections. The mistake stays readable.",
    },
    {
      time: "09:00",
      title: "The next morning",
      quiet: "Nobody can say whether it will happen again.",
      loud: "The import refuses that input, and there is a test to prove it.",
    },
  ],
};

export type Note = { slug: string; title: string; lead: string; body: string[] };

/** Each note gets its own page at /notes/<slug>. */
export const notes: Note[] = [
  {
    slug: "add-a-line",
    title: "Add a line, don’t rub one out",
    lead: "Bookkeepers worked this out centuries ago. A wrong entry gets a correcting entry, and both stay on the page.",
    body: [
      "Software usually does the opposite. We overwrite the row, the old value is gone, and the only witness is whoever remembers. It works until two people remember it differently.",
      "Keeping every change costs some storage and a little discipline. In return you can answer the questions that matter when something goes wrong: what it was, what it became, and what made it move.",
      "It does not have to be the whole system. Start with the few values people argue about, such as balances, limits, permissions and prices. Keep the history of those and let the rest be ordinary rows.",
      "The part people skip is the reason. A record of what changed is useful. A record of why saves the phone call.",
    ],
  },
  {
    slug: "the-schema-comes-first",
    title: "The schema is the first program",
    lead: "It runs before any of your code does, and it will still be running after most of that code has been replaced.",
    body: [
      "A schema makes promises. This is never empty. That always points at something real. These two cannot both be true. Each promise it makes is a check nobody has to remember to write.",
      "Leave a promise out and it does not disappear. It moves into the code, where it gets kept in nine places and forgotten in the tenth.",
      "So I spend longer here than seems reasonable. I write out the awkward cases by hand, with real-looking values, and see which ones the design lets through. A design that accepts nonsense will be given nonsense.",
      "None of this makes the first version perfect. It makes the second version a change you can describe, instead of an investigation.",
    ],
  },
  {
    slug: "write-the-error-first",
    title: "Write the error message first",
    lead: "If you cannot write a good error message, you do not yet know what the program expects.",
    body: [
      "A good one says what was wrong, which input it was, and what would have been accepted. That is three facts, and the code has to have all three in its hands at the moment it fails.",
      "This has a pleasant effect on design. You start checking input at the edge, where you still know where it came from, rather than six calls deep, where all you know is that something is null.",
      "Then read it as the person who will meet it: tired, in a terminal, with somebody waiting. “Invalid input” is a shrug. “Line 14: expected a date, got ‘tomorrow’” is a colleague.",
      "It takes a few minutes per failure. It is the cheapest documentation there is, and it turns up exactly when it is needed.",
    ],
  },
  {
    slug: "finished-is-allowed",
    title: "Finished is allowed",
    lead: "Some programs do their job and do not need to do another one. We are strangely bad at leaving them alone.",
    body: [
      "A quiet repository looks abandoned, so we find things to add. An option here, a second format there. Each one is reasonable, and together they are how a small tool becomes a platform nobody asked for.",
      "I would rather write down what a tool will not do. It is a short list and it settles most arguments before they start. The useful answer to “could it also” is often a second small tool.",
      "Finished still needs care. Dependencies move, machines change, somebody finds a real bug. That is maintenance, and it is a different job from growth.",
      "The best thing I can say about a program is that I forgot it was running.",
    ],
  },
];

/** Newest last. Add a line here when the site changes. */
export const changes = {
  heading: "Changes to this site",
  intro: "It would be odd to say all this and then edit the site in silence.",
  items: [
    { date: "2025-11-07", title: "Put up the first version" },
    { date: "2025-11-10", title: "Added analytics" },
    { date: "2026-11-16", title: "Added a favicon and app icons" },
    { date: "2026-11-20", title: "Rebuilt the site as a portfolio" },
    { date: "2026-11-20", title: "Added motion to the page" },
    { date: "2026-11-20", title: "Gave the copy a human voice" },
    { date: "2026-11-20", title: "Dropped the language from the copy" },
    { date: "2026-11-20", title: "Made the favicon plain: white SA on black" },
    { date: "2026-12-25", title: "Rebuilt the page so it settles as you scroll" },
  ],
};

export const contact = {
  heading: "Let’s build something that stays put.",
  reasons: [
    {
      title: "Before you build",
      body: "You have a data model you are unsure about, and nothing is standing on it yet.",
    },
    {
      title: "When it keeps moving",
      body: "The same value lives in three places and they no longer agree.",
    },
    {
      title: "When it is too clever",
      body: "It works, one person understands it, and that person would like a holiday.",
    },
  ],
  note: "Happy to talk about systems design, architecture, and the infrastructure underneath. This site is a work in progress, so there is more to come. It helps to say what the system does today, what must never change, and where it hurts.",
};

/** Sections in the order they appear. The header and the phone tabs read from this. */
export const sections = [
  { id: "about", label: "About" },
  ...(projects.length > 0 ? [{ id: "work", label: "Work" }] : []),
  { id: "how-i-work", label: "How I work" },
  { id: "notes", label: "Notes" },
  { id: "now", label: "Now" },
  { id: "contact", label: "Contact" },
];
