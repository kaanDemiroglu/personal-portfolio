"use client";

import { Moon, Sun } from "lucide-react";

type Props = { label: string; darkText: string; lightText: string };

/**
 * Light/dark switch. The current theme lives on <html data-theme>, set before first paint by an inline
 * script in the layout, so nothing here depends on React state and there is no flash or hydration mismatch.
 */
export function ThemeToggle({ label, darkText, lightText }: Props) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: the choice just lasts for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex h-9 items-center gap-2 rounded-full border-2 border-ink px-3 text-sm font-medium hover:bg-ink hover:text-cream"
    >
      <Moon size={16} aria-hidden="true" className="dark:hidden" />
      <Sun size={16} aria-hidden="true" className="hidden dark:block" />
      <span className="hidden sm:inline dark:sm:hidden">{darkText}</span>
      <span className="hidden dark:sm:inline">{lightText}</span>
    </button>
  );
}
