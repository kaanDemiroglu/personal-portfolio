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

// Public repos: descriptions are taken from each repository README. Private projects stay out until approved.
export const projects: Project[] = [
  {
    slug: "secure-my-mac",
    title: "secure-my-mac",
    summary: {
      en: "A local tamper alarm for a MacBook left alone for a short time in a public place. It sounds an alarm when the laptop is lifted and can notify you by iMessage. It does not physically prevent theft.",
      tr: "Halka açık yerde kısa süre yalnız bırakılan MacBook için yerel bir kurcalama alarmı. Bilgisayar kaldırılınca alarm çalar ve iMessage ile haber verebilir. Hırsızlığı fiziksel olarak önlemez.",
    },
    tech: ["Swift", "macOS"],
    visibility: "public",
    repoUrl: "https://github.com/kaanDemiroglu/secure-my-mac",
    approved: true,
  },
  {
    slug: "dodge-the-blocks",
    title: "dodge-the-blocks",
    summary: {
      en: "A browser game made for the course NMED 3203, Interactive Media Applications. Slide a square to catch rewards and dodge the rest while everything falls faster the longer you survive.",
      tr: "NMED 3203 Etkileşimli Medya Uygulamaları dersi için yapılmış bir tarayıcı oyunu. Ödülleri yakalamak ve diğerlerinden kaçmak için bir kareyi kaydırırsın; hayatta kaldıkça her şey hızlanır.",
    },
    tech: ["JavaScript", "HTML canvas", "CSS"],
    visibility: "public",
    repoUrl: "https://github.com/kaanDemiroglu/dodge-the-blocks",
    approved: true,
  },
  // Private (approval needed for each): KONT'S website, Hale Cabbar coaching site,
  // KONT'S ikas theme, Randevum, Prism AI. Athlevo is excluded for now.
];

export const visibleProjects = projects.filter((p) => p.approved);
