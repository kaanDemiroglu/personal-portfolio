import type { Localized } from "./types";

export type Project = {
  slug: string;
  title: string;
  summary: Localized;
  tech: string[];
  visibility: "public" | "private";
  /** Only for public repos. Private source code is never linked. */
  repoUrl?: string;
  demoUrl?: string;
  /** Owner approval gate: unapproved projects are not rendered. */
  approved: boolean;
};

// Descriptions are placeholders until the owner approves the text and screenshots.
export const projects: Project[] = [
  {
    slug: "secure-my-mac",
    title: "secure-my-mac",
    summary: { tr: "TODO(owner)", en: "TODO(owner)" },
    tech: [],
    visibility: "public",
    repoUrl: "https://github.com/kaanDemiroglu/secure-my-mac",
    approved: false,
  },
  {
    slug: "dodge-the-blocks",
    title: "dodge-the-blocks",
    summary: { tr: "TODO(owner)", en: "TODO(owner)" },
    tech: [],
    visibility: "public",
    repoUrl: "https://github.com/kaanDemiroglu/dodge-the-blocks",
    approved: false,
  },
  // Private (approval needed for each): KONT'S website, Hale Cabbar coaching site,
  // KONT'S ikas theme, Randevum, Prism AI. Athlevo is excluded for now.
];

export const visibleProjects = projects.filter((p) => p.approved);
