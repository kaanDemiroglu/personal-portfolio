import { focusAreas, skills } from "@/data/skills";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { Section } from "./Section";

export function Skills({ locale }: { locale: Locale }) {
  const m = t(locale).skills;
  const byHand = skills.filter((s) => s.origin === "hand");
  const withAi = skills.filter((s) => s.origin === "ai-assisted");

  return (
    <Section id="skills" title={m.heading}>
      <h3 className="text-xl font-semibold">{m.handLabel}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {byHand.map((s) => (
          <li key={s.name} className="rounded-full border-2 border-ink px-4 py-1.5">
            {s.name}
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-xl font-semibold">{m.aiLabel}</h3>
      <p className="mt-2 max-w-[62ch] text-ink-soft">{m.aiNote}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {withAi.map((s) => (
          <li key={s.name} className="rounded-full border-2 border-dashed border-ink-soft px-4 py-1.5">
            {s.name}
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-xl font-semibold">{m.focusLabel}</h3>
      <ul className="mt-3 space-y-1 text-lg">
        {focusAreas.map((a) => (
          <li key={a.en}>{a[locale]}</li>
        ))}
      </ul>
    </Section>
  );
}
