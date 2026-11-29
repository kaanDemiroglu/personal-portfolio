import { ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { Section } from "./Section";

export function Contact({ locale }: { locale: Locale }) {
  const m = t(locale).contact;
  const links = [
    { label: m.github, href: profile.links.github },
    { label: m.linkedin, href: profile.links.linkedin },
  ].filter((l) => l.href);

  return (
    <Section id="contact" title={m.heading}>
      <p className="max-w-[62ch] text-lg">{m.intro}</p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-6 inline-block break-all font-display text-2xl underline decoration-accent decoration-4 underline-offset-8 sm:text-4xl"
      >
        {profile.email}
      </a>

      <h3 className="mt-12 text-xl font-semibold">{m.elsewhere}</h3>
      <ul className="mt-3 flex flex-wrap gap-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2 hover:bg-ink hover:text-cream"
            >
              {l.label}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
