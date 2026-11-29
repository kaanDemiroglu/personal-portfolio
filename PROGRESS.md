# PROGRESS

Last updated: 2026-11-29 (evening). Source of truth for requirements is `SPEC.md`; this file records status and decisions.

## Status
| Roadmap step | State |
|---|---|
| 0-1. Analysis, repo setup, SPEC | Done |
| 2. Next.js scaffold, design tokens, data layer | Done |
| 3. Hero | Done. Portrait was added, then removed from the hero at the owner's request |
| 4. Sections, TR/EN | Done |
| 5. SEO, a11y | Done. 3D/perf polish: basics only, no Lighthouse run yet |
| 6. GitHub profile cleanup | Mostly done: profile README repo, profile fields, pins, topics, private contributions on. The portfolio repo gets a real README and then goes public (owner approved) |
| 7. Vercel deploy, CV | Done (live). CV added to the site (header button + section) |

`main` holds the full site. Repo: private `kaanDemiroglu/personal-portfolio`. Live on Vercel (project `personal-portfolio`, personal account): https://personal-portfolio-kaan.vercel.app (short, readable address added as a project domain; `personal-portfolio.vercel.app` is taken by someone else). The older alias `personal-portfolio-khaki-mu-88.vercel.app` and `kaandemiroglu.vercel.app` also work; the `*-kd-edcd.vercel.app` aliases sit behind Vercel Authentication. `NEXT_PUBLIC_SITE_URL` is set for production; update it if a custom domain is added.

## Decisions
- Routes are `/en` and `/tr`; `src/proxy.ts` redirects `/` by `Accept-Language` (Next 16 calls middleware "proxy").
- Hero was built from scratch (the Elias template file was never supplied). Colors are provisional until it is.
- Content gates: `approved` on projects, `confirmed` on communities, empty `experience` list, CV and portrait detected by file presence. Unapproved or missing content is not rendered.
- Projects (`src/data/projects.ts`) have a `status`: `released` ones appear in the Projects section, `in-development` ones in their own "In development" section. Both use the same README-style entry (tagline, what it does, made for, good to know, built with). The 3D carousel was dropped because only one project showed at a time; all projects are now visible at once.
- Light/dark theme: `data-theme` on `<html>`, set before first paint by an inline script (saved choice, else system preference). Toggle button in the header, labeled in TR/EN. Descriptions come from each repo's README/notes and were checked against the code (e.g. the KONT'S site has no blog route, so none is claimed). Private repos are never linked: only a description, tech, a live URL (if online) and a screenshot are shown. Athlevo repos stay excluded (team project).
- Released: KONT'S website, Hale Cabbar coaching site (both live on Vercel, with screenshots), secure-my-mac, dodge-the-blocks. In development: KONT'S ikas theme (dev store only), Randevum (phase 3), PRISM AI (stage 2).
- The Hale Cabbar screenshot shows the coach herself (her own public site). Remove `image` in `projects.ts` if she should not appear.
- Skills page states openly which stacks are hand-written (Java, C, C++, Git, GitHub) and which are AI-assisted (TypeScript, Next.js, Tailwind, Swift, Kotlin).
- Phone number is never published. The site CV (`public/cv/Kaan_Demiroglu_CV.pdf`) was rebuilt from the same text without the phone number, plus a "Portfolio Website" section with the short site link (`personal-portfolio-kaan.vercel.app`). It was checked with PDFKit (no phone in the text layer). A copy with the phone number and the site link for job applications is kept in the git-ignored `docs/Kaan_Demiroglu_CV_with-site-link.pdf`. The original private CV at the repo root is untouched and still git-ignored (`.gitignore` now ignores only `/Kaan_Demiroglu_CV.pdf`, so the `public/cv/` copy can be tracked).
- CV on the site: a "CV" button in the header and a CV section. There is one CV per language: `public/cv/Kaan_Demiroglu_CV.pdf` (English) and `public/cv/Kaan_Demiroglu_CV_TR.pdf` (Turkish translation of the same CV); the site links the one matching the page language, and the CV UI hides for a language whose file is missing (`cvPath(locale)` / `hasCv(locale)` in `src/lib/site.ts`). Each PDF links back to its own language version of this site. Copies with the phone number for job applications are kept in the git-ignored `docs/` (`..._with-site-link.pdf` and `..._TR_with-site-link.pdf`). If the CV changes, rebuild all four PDFs and keep the phone number out of `public/cv/`.
- Portrait: sent to fal.ai once (outfit edit and background removal, owner approved), used briefly in the hero, then removed at the owner's request. The hero is now text only. `FAL_KEY` is no longer needed by the site.

## Technical notes
- Next 16.4 runs with Cache Components: do not use `dynamicParams` or `new Date()` in prerendered components (build fails). Invalid locales return 404 via `notFound()`.
- Outlined name uses `paint-order: stroke fill` over a cream fill to hide the font's overlapping contours.
- Intro ink splash is pure CSS (works without JS). Headless screenshots can catch its first frame, so wait for `animation` to finish before judging.
- `.env.example` documents only `NEXT_PUBLIC_SITE_URL` (the site no longer uses any API key). A leftover `FAL_KEY` may still sit in the git-ignored `.env.local`; it is not needed.
- Repo settings: squash merge only, branch deleted after merge. Branch protection not enabled.

## Open items (owner)
1. Optional: buy a custom domain and connect it (then update `NEXT_PUBLIC_SITE_URL`).
2. Optional: tidy up the extra alias `kaandemiroglu.vercel.app` if it is not wanted (Vercel project domains).
3. Exact names and roles for the basketball club and the GDG chapter (`src/data/communities.ts`, set `confirmed: true`).
4. Review the project texts and screenshots; add personal-contribution wording per project if wanted; confirm Hale Cabbar is fine with her screenshot. Screenshots for the in-development projects are still missing.
5. Any work experience or certificates (`src/data/experience.ts`).
6. Optional: the Elias hero template file, to align colors and details.

## Next up
- Run `/code-review` and Lighthouse (performance, a11y, SEO) on the live site.
- GitHub profile README and public repo README/topics cleanup, one approval at a time.
