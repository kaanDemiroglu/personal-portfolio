/** A string available in both supported languages. */
export type Localized = { tr: string; en: string };

export type Locale = keyof Localized;
