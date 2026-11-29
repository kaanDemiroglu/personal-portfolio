import { Download } from "lucide-react";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { cvPath, hasCv } from "@/lib/site";
import { Section } from "./Section";

/** Hidden until an approved CV (without phone number) is placed in public/cv/. */
export function CvSection({ locale }: { locale: Locale }) {
  if (!hasCv()) return null;
  const m = t(locale).cv;
  return (
    <Section id="cv" title={m.heading}>
      <p className="max-w-[62ch] text-lg">{m.text}</p>
      <a
        href={cvPath}
        download
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-cream hover:bg-accent hover:text-ink"
      >
        <Download size={18} aria-hidden="true" />
        {m.download}
      </a>
    </Section>
  );
}
