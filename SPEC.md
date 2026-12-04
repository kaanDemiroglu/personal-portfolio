# SPEC — Personal Portfolio (Kaan Demiroğlu)

## Goal
A premium, bilingual (TR/EN) personal portfolio that is the central hub of a professional identity for job and internship applications. Content stays consistent with the CV, GitHub and LinkedIn. Only verified content is published.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS, Vercel. Motion (`motion/react`) and `lucide-react` for the hero. No backend, no database.

## Design direction
Based on the "Elias" editorial author hero supplied by the owner (kept as `src/components/ui/elias-author-hero.tsx`, adapted):
- Giant outlined name, cut-out portrait, ink-splash intro, ink-spotlight cursor, 3D hardcover carousel.
- Books become **project cards** (3D carousel). The "letter to tomorrow" becomes a short typed "currently working on" note.
- Palette/typography from the template (cream page, orange accent, ink). Fonts: Inter 900, Figtree, IBM Plex Mono loaded via `next/font`.
- Extra 3D/scroll depth below the hero (kept purposeful, lazy-loaded, no scroll-jacking).
- `prefers-reduced-motion`, keyboard access, contrast and mobile layout must hold. Lightweight fallback on mobile/low-power devices.

## Sections
Home, About Me, Skills, Projects, Education, Experience, CV / Resume, Contact, Social Links.

## Verified content (source: owner's CV + answers, 2026-11-29)
- Name: Kaan Demiroğlu. Location: İzmir, Türkiye.
- Education: Yaşar University, B.Sc. Software Engineering, 3rd year. English B2.
- Skills (hand-written): Java, C, C++. Git, GitHub. Areas: web development, e-commerce, mobile app development (iOS and Android), AI agent-based development.
- Skills built with AI-assisted development: TypeScript, JavaScript, React, Next.js, Tailwind, Swift, Kotlin. The site must say this honestly.
- Communities: a basketball club; GDG (Google Developer Groups). Exact names/roles: to be confirmed by the owner.
- Links: github.com/kaanDemiroglu, LinkedIn (from CV), email kdemiroglu09@gmail.com.
- Phone: not shown in the site text; included in the public CV PDFs (owner decision, 2026-12-04).
- Experience: none verified yet. The section stays hidden until the owner provides entries.

## Projects
Public: `secure-my-mac`, `dodge-the-blocks`.
Private (description, tech, screenshots, personal contribution only; never source code): KONT'S website, KONT'S ikas theme, Randevum, Prism AI. Each needs owner approval for what is shown.
Excluded for now: all Athlevo repositories (team project, contribution unverified).

## Content architecture
Central typed data in `src/data/` (`profile.ts`, `projects.ts`, `skills.ts`, `education.ts`, `communities.ts`). TR/EN strings in `src/i18n/`. Adding a project = one entry in `projects.ts`.

## Privacy and security
- `.env*`, private CV, `docs/` and screenshots are git-ignored. Only an approved CV copy goes to `public/cv/`.
- The owner's photo is sent to fal.ai only for the approved outfit edit; the API key lives in `.env.local`.
- No private repo content on the site beyond approved descriptions.

## Workflow rules
`main` is always deployable (Vercel deploys on push). Work happens on `feature/*` / `fix/*` branches, merged via PR (squash). No commit, push, deploy or visibility change without the owner's approval.

## Skills used
Installed and relevant: `find-skills`, `frontend-design`, `senior-frontend`, `ui-ux-pro-max`. External skill search (SEO, i18n, a11y, R3F) not run yet; needs owner approval before any install.

## Roadmap
0. Analysis (done). 1. Repo setup + SPEC (this commit). 2. Next.js scaffold + design tokens + data layer. 3. Hero adaptation + portrait asset. 4. Remaining sections + TR/EN. 5. 3D polish, performance, a11y, SEO. 6. GitHub profile cleanup (separate approvals). 7. CV suggestions, Vercel deploy.

## Open items
- fal.ai API key and the portrait edit (professional outfit, cut-out on transparent background).
- Names of the basketball club and GDG chapter; roles.
- Which private projects, screenshots and descriptions may be shown.
- Any experience, certificates, or the missing project details.
