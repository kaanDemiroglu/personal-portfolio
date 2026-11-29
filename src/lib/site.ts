import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "@/data/types";
import { experience } from "@/data/experience";
import { inDevelopmentProjects, releasedProjects } from "@/data/projects";
import { t } from "@/i18n/messages";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** One CV per language: the Turkish site links the Turkish CV, the English site the English one. */
export const cvPath = (locale: Locale) =>
  locale === "tr" ? "/cv/Kaan_Demiroglu_CV_TR.pdf" : "/cv/Kaan_Demiroglu_CV.pdf";

const exists = (publicPath: string) => existsSync(join(process.cwd(), "public", publicPath));

/** Approved CV copies (without phone number) in public/cv/. A language without its file hides the CV UI. */
export const hasCv = (locale: Locale) => exists(cvPath(locale));

/** Sections that actually have content, in page order. Empty sections stay hidden. */
export function navSections(locale: Locale) {
  const n = t(locale).nav;
  return [
    { id: "about", label: n.about },
    { id: "skills", label: n.skills },
    ...(releasedProjects.length > 0 ? [{ id: "projects", label: n.projects }] : []),
    ...(inDevelopmentProjects.length > 0 ? [{ id: "in-development", label: n.inDevelopment }] : []),
    { id: "education", label: n.education },
    ...(experience.length > 0 ? [{ id: "experience", label: n.experience }] : []),
    ...(hasCv(locale) ? [{ id: "cv", label: n.cv }] : []),
    { id: "contact", label: n.contact },
  ];
}
