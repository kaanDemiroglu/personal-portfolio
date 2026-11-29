"use client";

import { useRef } from "react";
import { MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";
import { Portrait } from "./Portrait";
import { TypedNote } from "./TypedNote";

type Props = { locale?: Locale; portraitSrc: string | null };

export function Hero({ locale = "en", portraitSrc }: Props) {
  const m = t(locale).hero;
  const ref = useRef<HTMLElement>(null);
  const [first, ...rest] = profile.name.toLocaleUpperCase("tr-TR").split(" ");
  const last = rest.join(" ");

  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  function onPointerLeave() {
    ref.current?.style.setProperty("--mx", "-400px");
    ref.current?.style.setProperty("--my", "-400px");
  }

  const nameClass =
    "font-display block whitespace-nowrap leading-[1] tracking-tight text-[clamp(3.4rem,15.5vw,15rem)]";

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex min-h-svh flex-col overflow-hidden px-5 pt-6 sm:px-10"
    >
      <div className="ink-splash pointer-events-none fixed inset-0 z-50 bg-ink" aria-hidden="true" />
      <div className="ink-splash-accent pointer-events-none fixed inset-0 z-40 bg-accent" aria-hidden="true" />

      <p className="relative z-20 flex items-center gap-1.5 text-sm text-ink-soft">
        <MapPin size={14} aria-hidden="true" />
        {profile.location}
      </p>

      <h1 className="relative z-0 mt-[6svh] select-none" aria-label={profile.name}>
        <span aria-hidden="true" className="relative block">
          <span className={`${nameClass} outline-text`}>{first}</span>
          <span className={`${nameClass} outline-text`}>{last}</span>
          <span className="ink-fill absolute inset-0">
            <span className={nameClass}>{first}</span>
            <span className={nameClass}>{last}</span>
          </span>
        </span>
      </h1>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[68svh] justify-center">
        <Portrait src={portraitSrc} alt={m.portraitAlt} />
      </div>

      <div className="relative z-20 mt-auto flex flex-col gap-2 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-xs text-base text-ink-soft">
          <span className="block text-sm text-ink">{m.noteLabel}</span>
          <TypedNote text={m.note} />
        </p>
        <p className="text-lg font-medium sm:text-right">{m.role}</p>
      </div>
    </section>
  );
}
