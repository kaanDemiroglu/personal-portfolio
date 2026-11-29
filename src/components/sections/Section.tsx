import type { ReactNode } from "react";

type Props = { id: string; title: string; children: ReactNode };

/** Shared frame: heading on the left, content on the right (stacked on mobile). */
export function Section({ id, title, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28 border-t border-line px-5 py-20 sm:px-10 md:scroll-mt-16"
    >
      <div className="grid max-w-6xl gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 id={`${id}-heading`} className="font-display text-4xl sm:text-5xl">
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
