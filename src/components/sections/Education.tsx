import { education } from "@/data/education";
import { profile } from "@/data/profile";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { Section } from "./Section";

export function Education({ locale }: { locale: Locale }) {
  const m = t(locale).education;
  return (
    <Section id="education" title={m.heading}>
      {education.map((e) => (
        <article key={e.school}>
          <h3 className="font-display text-3xl">{e.school}</h3>
          <p className="mt-2 text-lg">{e.degree[locale]}</p>
          <p className="text-ink-soft">{e.status[locale]}</p>
        </article>
      ))}
      <ul className="mt-8 text-ink-soft">
        {profile.languages.map((l) => (
          <li key={l.name.en}>
            {l.name[locale]}: {l.level}
          </li>
        ))}
      </ul>
    </Section>
  );
}
