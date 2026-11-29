"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, Lock } from "lucide-react";
import type { Locale } from "@/data/types";
import type { Project } from "@/data/projects";
import { t } from "@/i18n/messages";

const CARD_W = 280;

function Cover({ project, locale }: { project: Project; locale: Locale }) {
  const m = t(locale).projects;
  return (
    <div className="flex h-full overflow-hidden rounded-r-md bg-ink text-cream shadow-2xl">
      <div className="w-3 shrink-0 bg-accent" aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col">
        {project.image && (
          <Image
            src={project.image.src}
            alt={project.image.alt[locale]}
            width={560}
            height={350}
            sizes="280px"
            className="h-32 w-full shrink-0 object-cover object-top"
          />
        )}
        <div className="flex flex-1 flex-col justify-between gap-3 p-5">
          <div>
            <h3 className="font-display text-2xl leading-tight">{project.title}</h3>
            <p className="mt-2 text-sm leading-snug text-cream/80">{project.summary[locale]}</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-cream/70">{project.tech.join(", ")}</p>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="inline-flex items-center gap-1.5 text-sm underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                {m.viewSite}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.visibility === "public" && project.repoUrl && (
              <a
                href={project.repoUrl}
                className="inline-flex items-center gap-1.5 text-sm underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                {m.viewRepo}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.visibility === "private" && (
              <p className="flex items-start gap-1.5 text-xs text-cream/70">
                <Lock size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
                {m.privateNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectCarousel({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const m = t(locale).projects;
  const [index, setIndex] = useState(0);
  const n = projects.length;
  if (n === 0) return null;

  const step = 360 / n;
  const radius = Math.max(260, Math.round(CARD_W / 2 / Math.tan(Math.PI / Math.max(n, 3))) + 40);
  const go = (d: number) => setIndex((i) => i + d);
  const active = ((index % n) + n) % n;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-28 border-t border-line px-5 py-20 sm:px-10 md:scroll-mt-16"
    >
      <h2 id="projects-heading" className="font-display text-4xl sm:text-5xl">
        {m.heading}
      </h2>

      {/* Lightweight fallback: mobile and reduced motion get a plain scroll list. */}
      <ul className="mt-10 flex snap-x gap-4 overflow-x-auto pb-4 md:hidden motion-reduce:flex">
        {projects.map((p) => (
          <li key={p.slug} className="h-[30rem] w-72 shrink-0 snap-start">
            <Cover project={p} locale={locale} />
          </li>
        ))}
      </ul>

      <div className="hidden md:block motion-reduce:hidden">
        <div className="mx-auto mt-10 h-[30rem]" style={{ perspective: "1600px", width: CARD_W }}>
          <ul
            className="relative h-full w-full transition-transform duration-700 ease-out"
            style={{ transformStyle: "preserve-3d", transform: `translateZ(-${radius}px) rotateY(${-index * step}deg)` }}
          >
            {projects.map((p, k) => (
              <li
                key={p.slug}
                className="absolute inset-0"
                style={{ transform: `rotateY(${k * step}deg) translateZ(${radius}px)`, backfaceVisibility: "hidden" }}
                inert={k !== active}
              >
                <Cover project={p} locale={locale} />
              </li>
            ))}
          </ul>
        </div>
        {n > 1 && (
          <div className="mt-10 flex justify-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label={m.prev} className="rounded-full border border-line p-3 hover:bg-ink hover:text-cream">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={m.next} className="rounded-full border border-line p-3 hover:bg-ink hover:text-cream">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
