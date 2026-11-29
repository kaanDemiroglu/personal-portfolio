import { profile } from "@/data/profile";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="flex flex-col gap-1 border-t border-line px-5 py-8 text-sm text-ink-soft sm:flex-row sm:justify-between sm:px-10">
      <p>© {t(locale).footer.rights}</p>
      <p>{profile.location}</p>
    </footer>
  );
}
