import Image from "next/image";

type Props = { src: string | null; alt: string };

/** Cut-out portrait, or a neutral silhouette until the approved portrait exists. */
export function Portrait({ src, alt }: Props) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={900}
        height={1200}
        priority
        className="h-full w-auto object-contain object-bottom"
      />
    );
  }
  return (
    <svg
      viewBox="0 0 400 520"
      aria-hidden="true"
      className="h-full w-auto"
      fill="var(--ink)"
      fillOpacity="0.08"
    >
      <circle cx="200" cy="150" r="82" />
      <path d="M40 520c0-120 60-210 160-210s160 90 160 210z" />
    </svg>
  );
}
