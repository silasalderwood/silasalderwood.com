# Silas Alderwood - Portfolio Website

A work in progress portfolio website built with Next.js, TypeScript, and Tailwind CSS.

> Architecting immutable systems. Probably nothing.

## Getting Started

First, install the dependencies:

```bash
pnpm install
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build for Production

```bash
pnpm build
pnpm start
```

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React 18** - UI library
- **Google Analytics** - Analytics and event tracking via @next/third-parties

## Editing the site

All copy, links and metadata live in **`lib/site.ts`**, one file, no components to
touch.

```ts
export const site = {
  name: "Silas Alderwood",
  description: "...",
  email: "", // leave empty to hide the email card in Contact
};
```

- **Notes**: add an entry to `notes`. It gets a page at `/notes/<slug>`, a row on
  the home page and a line in the sitemap.
- **Work**: edit `projects`. Leave it empty to hide the section and its links.
- **Changes to this site**: add a line to `changes`, newest last.

## Design

The page does what the copy says: things arrive loose and settle into place as you
scroll.

- **Type**: Plus Jakarta Sans for text, Instrument Serif for the one italic accent.
- **Colour**: a single cobalt accent over warm paper in light mode and a cool
  near-black in dark mode. Both themes follow the operating system setting.
- **Tokens**: colours and fonts are CSS custom properties in `app/globals.css`,
  exposed to Tailwind in `tailwind.config.ts`.
- **Motion**: `ScrollScenes` reads the scroll position once per frame and writes
  `--p`, from 0 (loose) to 1 (settled), on every `[data-scene]`. The CSS in
  `app/globals.css` does the rest. `--p` is 1 by default, so sections are complete
  without JavaScript, and under `prefers-reduced-motion` nothing moves or pins.

## Google Analytics Setup

1. Get your Google Analytics Measurement ID (GA4) from [Google Analytics](https://analytics.google.com/)
2. Create a `.env.local` file in the root directory:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
3. Replace `G-XXXXXXXXXX` with your actual Measurement ID
4. Restart your development server

### Event Tracking

Use the analytics utilities from `lib/analytics.ts` to track custom events:

```typescript
import { analytics } from '@/lib/analytics';

// Track button clicks
analytics.trackClick('Contact Button', 'header');

// Track link clicks
analytics.trackLink('https://example.com', 'External Link');

// Track custom events
import { trackEvent } from '@/lib/analytics';
trackEvent('custom_event', {
  event_category: 'engagement',
  event_label: 'custom_action'
});
```

## Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout: fonts, metadata, header, footer, analytics
│   ├── page.tsx          # Home page, one component per section
│   ├── notes/[slug]/     # A page for each note
│   ├── not-found.tsx     # 404
│   ├── globals.css       # Design tokens, base styles and scroll scenes
│   ├── opengraph-image.tsx # Social card
│   ├── robots.ts         # robots.txt
│   └── sitemap.ts        # sitemap.xml
├── components/
│   ├── ScrollScenes.tsx  # Drives every scroll animation
│   ├── HeroName.tsx      # The name whose letters lock into place
│   ├── PrincipleFigure.tsx # Drawings on the How I work cards
│   ├── SiteHeader.tsx    # Sticky header
│   ├── SectionTabs.tsx   # Bottom navigation on phones
│   ├── SiteFooter.tsx
│   ├── LocalTime.tsx     # Clock in the site's timezone
│   └── SocialLinkCard.tsx # Tracked social link
├── hooks/
│   ├── useActiveSection.ts # Which section is being read
│   └── useAnalytics.ts
├── lib/
│   ├── site.ts           # All site content
│   └── analytics.ts      # Google Analytics helpers
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## License

MIT License - See LICENSE file for details.
