import type { Localized } from "./types";

/** "hand" = written by hand; "ai-assisted" = built with AI-assisted development. The site states this openly. */
export type SkillOrigin = "hand" | "ai-assisted";

export type Skill = { name: string; origin: SkillOrigin };

export const skills: Skill[] = [
  { name: "Java", origin: "hand" },
  { name: "C", origin: "hand" },
  { name: "C++", origin: "hand" },
  { name: "Git", origin: "hand" },
  { name: "GitHub", origin: "hand" },
  { name: "TypeScript", origin: "ai-assisted" },
  { name: "Next.js", origin: "ai-assisted" },
  { name: "Tailwind CSS", origin: "ai-assisted" },
  { name: "Swift", origin: "ai-assisted" },
  { name: "Kotlin", origin: "ai-assisted" },
];

export const focusAreas: Localized[] = [
  { tr: "Web geliştirme", en: "Web development" },
  { tr: "E-ticaret", en: "E-commerce" },
  { tr: "Yapay zeka otomasyonu", en: "AI automation" },
];
