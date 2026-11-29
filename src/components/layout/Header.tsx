import Link from "next/link";
import { profile } from "@/data/profile";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { cvPath, hasCv } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

type Props = { locale: Locale; sections: { id: string; label: string }[] };

export function Header({ locale, sections }: Props) {
  const m = t(locale).nav;
  const other: Locale = locale === "en" ? "tr" : "en";

  const links = sections.map((s) => (
    <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap hover:text-accent">
      {s.label}
    </a>
  ));

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        {m.skip}
      </a>
      <div className="flex h-16 items-center justify-between px-5 sm:px-10">
        <Link href={`/${locale}`} aria-label={profile.name} className="font-display text-2xl">
          KD
        </Link>
        <nav aria-label={m.label} className="hidden items-center gap-7 text-sm md:flex">
          {links}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle label={m.themeLabel} darkText={m.themeDark} lightText={m.themeLight} />
          {hasCv(locale) && (
            <a
              href={cvPath(locale)}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-ink px-4 py-1 text-sm font-medium text-cream hover:bg-accent"
            >
              {m.cv}
            </a>
          )}
          <Link
            href={`/${other}`}
            lang={other}
            hrefLang={other}
            aria-label={m.switchLabel}
            className="rounded-full border-2 border-ink px-3 py-1 text-sm font-medium hover:bg-ink hover:text-cream"
          >
            {other.toUpperCase()}
          </Link>
        </div>
      </div>
      {/* Mobile: the same links as a scrollable row, no menu script needed. */}
      <nav aria-label={m.label} className="flex gap-6 overflow-x-auto px-5 pb-3 text-sm md:hidden">
        {links}
      </nav>
    </header>
  );
}
