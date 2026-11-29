import { experience } from "@/data/experience";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { Section } from "./Section";

/** Hidden until verified entries exist in src/data/experience.ts. */
export function Experience({ locale }: { locale: Locale }) {
  if (experience.length === 0) return null;
  return (
    <Section id="experience" title={t(locale).experience.heading}>
      <ol className="space-y-8">
        {experience.map((e) => (
          <li key={`${e.organization}-${e.period}`}>
            <h3 className="font-display text-2xl">{e.organization}</h3>
            <p className="text-ink-soft">
              {e.role[locale]}, {e.period}
            </p>
            <p className="mt-2 max-w-[62ch]">{e.summary[locale]}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
