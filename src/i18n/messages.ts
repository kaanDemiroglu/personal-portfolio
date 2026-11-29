import type { Locale } from "@/data/types";

export const messages = {
  en: {
    hero: {
      role: "Software Engineering student",
      noteLabel: "Currently working on",
      note: "this portfolio site.",
      portraitAlt: "Portrait of Kaan Demiroğlu",
    },
    projects: {
      heading: "Projects",
      prev: "Previous project",
      next: "Next project",
      viewRepo: "View repository",
    },
  },
  tr: {
    hero: {
      role: "Yazılım Mühendisliği öğrencisi",
      noteLabel: "Şu an üzerinde çalıştığım",
      note: "bu portföy sitesi.",
      portraitAlt: "Kaan Demiroğlu portresi",
    },
    projects: {
      heading: "Projeler",
      prev: "Önceki proje",
      next: "Sonraki proje",
      viewRepo: "Depoyu görüntüle",
    },
  },
} satisfies Record<Locale, unknown>;

export function t(locale: Locale) {
  return messages[locale];
}
