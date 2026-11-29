import type { Localized } from "./types";

export const profile = {
  name: "Kaan Demiroğlu",
  location: "İzmir, Türkiye",
  email: "kaandemiroglu09@icloud.com",
  // Phone is intentionally NOT published.
  links: {
    github: "https://github.com/kaanDemiroglu",
    linkedin: "https://www.linkedin.com/in/kaan-demiro%C4%9Flu-44bb95375/", // from the CV
  },
  headline: {
    tr: "Yazılım Mühendisliği öğrencisi",
    en: "Software Engineering student",
  } satisfies Localized,
  languages: [{ name: { tr: "İngilizce", en: "English" } as Localized, level: "B2" }],
} as const;
