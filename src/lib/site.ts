import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "@/data/types";
import { experience } from "@/data/experience";
import { visibleProjects } from "@/data/projects";
import { t } from "@/i18n/messages";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const cvPath = "/cv/Kaan_Demiroglu_CV.pdf";

const exists = (publicPath: string) => existsSync(join(process.cwd(), "public", publicPath));

/** Approved cut-out portrait. Absent until added to public/. */
export const portraitSrc = () => (exists("portrait.png") ? "/portrait.png" : null);

/** Approved CV copy (without phone number). Absent until added to public/cv/. */
export const hasCv = () => exists(cvPath);

/** Sections that actually have content, in page order. Empty sections stay hidden. */
export function navSections(locale: Locale) {
  const n = t(locale).nav;
  return [
    { id: "about", label: n.about },
    { id: "skills", label: n.skills },
    ...(visibleProjects.length > 0 ? [{ id: "projects", label: n.projects }] : []),
    { id: "education", label: n.education },
    ...(experience.length > 0 ? [{ id: "experience", label: n.experience }] : []),
    ...(hasCv() ? [{ id: "cv", label: n.cv }] : []),
    { id: "contact", label: n.contact },
  ];
}
