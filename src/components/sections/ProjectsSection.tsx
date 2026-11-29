import { releasedProjects } from "@/data/projects";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { ProjectEntry } from "./ProjectEntry";
import { Section } from "./Section";

export function ProjectsSection({ locale }: { locale: Locale }) {
  if (releasedProjects.length === 0) return null;
  const m = t(locale).projects;
  return (
    <Section id="projects" title={m.heading}>
      <p className="max-w-[62ch] text-lg text-ink-soft">{m.intro}</p>
      <div className="mt-10 divide-y divide-line border-y border-line px-0">
        {releasedProjects.map((p) => (
          <ProjectEntry key={p.slug} project={p} locale={locale} />
        ))}
      </div>
    </Section>
  );
}
