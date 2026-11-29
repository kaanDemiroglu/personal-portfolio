import { inDevelopmentProjects } from "@/data/projects";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { ProjectEntry } from "./ProjectEntry";
import { Section } from "./Section";

/** Projects still being built. Hidden when none are approved. */
export function InDevelopment({ locale }: { locale: Locale }) {
  if (inDevelopmentProjects.length === 0) return null;
  const m = t(locale).inDevelopment;
  return (
    <Section id="in-development" title={m.heading}>
      <p className="max-w-[62ch] text-lg text-ink-soft">{m.intro}</p>
      <div className="mt-10 divide-y divide-line border-y border-line">
        {inDevelopmentProjects.map((p) => (
          <ProjectEntry key={p.slug} project={p} locale={locale} />
        ))}
      </div>
    </Section>
  );
}
