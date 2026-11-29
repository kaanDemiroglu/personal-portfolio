import type { Locale } from "@/data/types";

export const locales: Locale[] = ["en", "tr"];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}
