import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { Section } from "./Section";

export function About({ locale }: { locale: Locale }) {
  const m = t(locale).about;
  return (
    <Section id="about" title={m.heading}>
      <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
        <p>{m.p1}</p>
        <p>{m.p2}</p>
        <p className="text-ink-soft">{m.p3}</p>
      </div>
    </Section>
  );
}
