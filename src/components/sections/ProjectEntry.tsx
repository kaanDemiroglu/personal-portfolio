import Image from "next/image";
import { ExternalLink, Lock } from "lucide-react";
import type { Project } from "@/data/projects";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/messages";

/** One project, written so it can be understood at a glance: what it is, what it does, who it is for. */
export function ProjectEntry({ project: p, locale }: { project: Project; locale: Locale }) {
  const m = t(locale).projects;
  const inDev = p.status === "in-development";

  return (
    <article id={p.slug} className="scroll-mt-28 py-10 first:pt-0 md:scroll-mt-20">
      {p.image && (
        <Image
          src={p.image.src}
          alt={p.image.alt[locale]}
          width={1000}
          height={625}
          sizes="(min-width: 768px) 700px, 100vw"
          className="mb-6 h-auto w-full rounded-md border border-line"
        />
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 className="font-display text-3xl">{p.title}</h3>
        <span
          className={`rounded-full px-3 py-0.5 text-sm ${
            inDev ? "border-2 border-dashed border-accent" : "border-2 border-ink"
          }`}
        >
          {p.statusLabel[locale]}
        </span>
      </div>

      <p className="mt-3 max-w-[58ch] text-xl leading-snug">{p.tagline[locale]}</p>

      <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-[9rem_minmax(0,1fr)]">
        <dt className="font-semibold">{m.whatItDoes}</dt>
        <dd>
          <ul className="list-disc space-y-1.5 pl-5">
            {p.features.map((f) => (
              <li key={f.en}>{f[locale]}</li>
            ))}
          </ul>
        </dd>

        <dt className="font-semibold">{m.forWhom}</dt>
        <dd>{p.audience[locale]}</dd>

        {p.caveat && (
          <>
            <dt className="font-semibold">{m.goodToKnow}</dt>
            <dd className="text-ink-soft">{p.caveat[locale]}</dd>
          </>
        )}

        <dt className="font-semibold">{m.builtWith}</dt>
        <dd>
          <ul className="flex flex-wrap gap-2">
            {p.tech.map((x) => (
              <li key={x} className="rounded-full border border-line px-3 py-0.5 text-sm">
                {x}
              </li>
            ))}
          </ul>
        </dd>
      </dl>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {p.liveUrl && (
          <a
            href={p.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 text-cream hover:bg-accent hover:text-cream"
          >
            {m.viewSite}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
        {p.visibility === "public" && p.repoUrl && (
          <a
            href={p.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2 hover:bg-ink hover:text-cream"
          >
            {m.viewRepo}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
        {p.visibility === "private" && (
          <p className="flex items-center gap-1.5 text-sm text-ink-soft">
            <Lock size={14} aria-hidden="true" />
            {m.privateNote}
          </p>
        )}
      </div>
    </article>
  );
}
