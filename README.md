# Personal Portfolio

The personal portfolio of **Kaan Demiroğlu**, a Software Engineering student in İzmir, Türkiye. It is the central place for my projects, skills, education and CV, in English and Turkish.

**Live:** [personal-portfolio-kaan.vercel.app](https://personal-portfolio-kaan.vercel.app)

## What is in it

- **Hero:** a giant outlined name, a CSS ink-splash intro, an ink spotlight that follows the cursor and a typed "currently working on" note.
- **Sections:** About, Skills, Projects, In development, Education, Experience, CV and Contact.
- **Projects written to be understood at a glance:** a one-line description, what it does, who it is for, what to know before using it, and what it is built with. Finished projects and projects still in development have their own sections.
- **English and Turkish:** `/en` and `/tr`. The root `/` redirects by browser language.
- **Light and dark theme:** saved between visits, follows the system on the first visit, no flash on load.
- **One CV per language:** the Turkish page links the Turkish CV, the English page the English one.
- **SEO:** per-language metadata, canonical and hreflang links, Open Graph image, sitemap, `robots.txt` and JSON-LD.
- **Accessibility:** skip link, visible keyboard focus, `prefers-reduced-motion` support and no horizontal scrolling on mobile.

## How it was built

The skills section of the site says which technologies I write by hand (Java, C, C++) and which I use with AI-assisted development (TypeScript, Next.js, Tailwind CSS, Swift, Kotlin). This site belongs to the second group: it was built with AI-assisted development using [Claude Code](https://claude.com/claude-code). After the initial setup, every change came in through a pull request that I approved and merged. The working rules are in [`CLAUDE.md`](CLAUDE.md).

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- [Motion](https://motion.dev) and [lucide-react](https://lucide.dev)
- Fonts through `next/font`: Inter, Figtree and IBM Plex Mono
- Hosted on [Vercel](https://vercel.com)

There is no backend and no database. All content lives in typed files in the repository.

## Getting started

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/kaanDemiroglu/personal-portfolio.git
cd personal-portfolio
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production site and checks types |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |

Run `npm run lint` and `npm run build` before opening a pull request.

### Environment

Copy `.env.example` to `.env.local` if you want to set it. There is one optional variable:

| Variable | What it is for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site address, used for canonical links, the sitemap and social previews. Defaults to `http://localhost:3000`. |

## Project structure

```
src/
  app/[locale]/   pages, layout and Open Graph image (routes /en and /tr)
  components/     hero/, layout/ and sections/
  data/           typed content: profile, projects, skills, education, experience
  i18n/           locales and the English and Turkish messages
  lib/            helpers (CV paths, which sections to show)
  proxy.ts        redirects "/" to /en or /tr by browser language
public/
  cv/             the CV PDFs
  projects/       project screenshots
```

## Adding content

Content is data, so most changes touch one file:

- **A project:** add one entry to `src/data/projects.ts`. It appears in Projects or In development depending on its `status`. `approved: false` keeps it hidden.
- **Work experience:** add it to `src/data/experience.ts`. The section appears when the list is not empty.
- **Text and translations:** `src/i18n/messages.ts`.
- **A screenshot:** put it in `public/projects/` and set the project's `image`.
- **The CV:** `public/cv/Kaan_Demiroglu_CV.pdf` (English) and `public/cv/Kaan_Demiroglu_CV_TR.pdf` (Turkish). The CV buttons hide for a language whose file is missing.

## Content and privacy rules

- Only verified content is published. Anything unconfirmed stays hidden behind an `approved` or `confirmed` flag.
- Private projects show an approved description, the tech, a live link if there is one and a screenshot. Their source code is never shown.
- The site text does not show my phone number. The CV PDFs in `public/cv/` do include it, by my decision.
- Secrets, the private CV and private reference notes are git-ignored.

## Deployment

The site is deployed on Vercel. Every push to `main` goes live, so `main` is always deployable. Work happens on short-lived branches and comes in through pull requests with squash merge.

## More

- [`SPEC.md`](SPEC.md): what the site must do.
- [`PROGRESS.md`](PROGRESS.md): current status, decisions and technical notes.
