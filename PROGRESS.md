# PROGRESS

Last updated: 2026-11-29. Source of truth for requirements is `SPEC.md`; this file records status and decisions.

## Status
| Roadmap step | State |
|---|---|
| 0-1. Analysis, repo setup, SPEC | Done |
| 2. Next.js scaffold, design tokens, data layer | Done |
| 3. Hero, portrait | Done (portrait is AI-edited; owner approved) |
| 4. Sections, TR/EN | Done |
| 5. SEO, a11y | Done. 3D/perf polish: basics only, no Lighthouse run yet |
| 6. GitHub profile cleanup | Not started (each change needs owner approval) |
| 7. CV, Vercel deploy | Not started |

`main` holds the full site (PR #1, squashed). Repo: private `kaanDemiroglu/personal-portfolio`. Not deployed.

## Decisions
- Routes are `/en` and `/tr`; `src/proxy.ts` redirects `/` by `Accept-Language` (Next 16 calls middleware "proxy").
- Hero was built from scratch (the Elias template file was never supplied). Colors are provisional until it is.
- Content gates: `approved` on projects, `confirmed` on communities, empty `experience` list, CV and portrait detected by file presence. Unapproved or missing content is not rendered.
- Public projects (`secure-my-mac`, `dodge-the-blocks`) are shown with descriptions taken from their READMEs. Private projects stay out until approved.
- Skills page states openly which stacks are hand-written (Java, C, C++, Git, GitHub) and which are AI-assisted (TypeScript, Next.js, Tailwind, Swift, Kotlin).
- Phone number is never published. The private CV contains it, so it must not be copied to `public/cv/` as is.
- Portrait: sent to fal.ai once, only for the outfit edit and background removal, with owner approval. The edit changed the facial expression (smile became neutral); owner accepted.

## Technical notes
- Next 16.4 runs with Cache Components: do not use `dynamicParams` or `new Date()` in prerendered components (build fails). Invalid locales return 404 via `notFound()`.
- Outlined name uses `paint-order: stroke fill` over a cream fill to hide the font's overlapping contours.
- Intro ink splash is pure CSS (works without JS). Headless screenshots can catch its first frame, so wait for `animation` to finish before judging.
- `FAL_KEY` lives only in `.env.local` (git-ignored). `.env.example` documents `FAL_KEY` and `NEXT_PUBLIC_SITE_URL` with empty values.
- Repo settings: squash merge only, branch deleted after merge. Branch protection not enabled.

## Open items (owner)
1. Connect Vercel and set `NEXT_PUBLIC_SITE_URL` to the live address.
2. Provide a CV copy without the phone number, to be placed at `public/cv/Kaan_Demiroglu_CV.pdf` (CV section then appears).
3. Exact names and roles for the basketball club and the GDG chapter (`src/data/communities.ts`, set `confirmed: true`).
4. Approval, descriptions and screenshots for private projects: KONT'S website, Hale Cabbar coaching site, KONT'S ikas theme, Randevum, Prism AI. Athlevo stays excluded.
5. Any work experience or certificates (`src/data/experience.ts`).
6. Optional: the Elias hero template file, to align colors and details.

## Next up
- Run `/code-review` on the merged site, Lighthouse (performance, a11y, SEO) on the Vercel preview.
- GitHub profile README and public repo README/topics cleanup, one approval at a time.
