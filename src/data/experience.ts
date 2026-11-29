import type { Localized } from "./types";

export type Experience = {
  organization: string;
  role: Localized;
  period: string;
  summary: Localized;
};

// No verified entries yet: the Experience section stays hidden while this list is empty.
export const experience: Experience[] = [];
