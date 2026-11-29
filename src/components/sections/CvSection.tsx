import { Download, FileText } from "lucide-react";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { cvPath, hasCv } from "@/lib/site";
import { Section } from "./Section";

/** Hidden until an approved CV (without phone number) is placed in public/cv/. */
export function CvSection({ locale }: { locale: Locale }) {
  if (!hasCv(locale)) return null;
  const m = t(locale).cv;
  return (
    <Section id="cv" title={m.heading}>
      <p className="max-w-[62ch] text-lg">{m.text}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={cvPath(locale)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-cream hover:bg-accent"
        >
          <FileText size={18} aria-hidden="true" />
          {m.view}
        </a>
        <a
          href={cvPath(locale)}
          download
          className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 hover:bg-ink hover:text-cream"
        >
          <Download size={18} aria-hidden="true" />
          {m.download}
        </a>
      </div>
    </Section>
  );
}
