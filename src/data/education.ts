import type { Localized } from "./types";

export type Education = {
  school: string;
  degree: Localized;
  status: Localized;
};

export const education: Education[] = [
  {
    school: "Yaşar University",
    degree: { tr: "Yazılım Mühendisliği, Lisans", en: "B.Sc. Software Engineering" },
    status: { tr: "3. sınıf", en: "3rd year" },
  },
];
