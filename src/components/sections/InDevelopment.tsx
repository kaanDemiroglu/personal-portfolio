import { Lock } from "lucide-react";
import { inDevelopmentProjects } from "@/data/projects";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { Section } from "./Section";

/** Projects still being built. Hidden when none are approved. */
export function InDevelopment({ locale }: { locale: Locale }) {
  if (inDevelopmentProjects.length === 0) return null;
  const m = t(locale);
  return (
    <Section id="in-development" title={m.inDevelopment.heading}>
      <p className="max-w-[62ch] text-lg text-ink-soft">{m.inDevelopment.intro}</p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {inDevelopmentProjects.map((p) => (
          <li key={p.slug} className="py-6">
            <h3 className="font-display text-2xl">{p.title}</h3>
            {p.progress && (
              <p className="mt-2 inline-block rounded-full border-2 border-dashed border-accent px-3 py-0.5 text-sm">
                {p.progress[locale]}
              </p>
            )}
            <p className="mt-3 max-w-[62ch]">{p.summary[locale]}</p>
            <p className="mt-3 text-sm text-ink-soft">{p.tech.join(", ")}</p>
            {p.visibility === "private" && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-soft">
                <Lock size={14} aria-hidden="true" />
                {m.projects.privateNote}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
