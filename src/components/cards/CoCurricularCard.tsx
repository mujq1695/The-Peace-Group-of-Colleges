import Image from "next/image";
import type { CoCurricularAchievement } from "@/lib/types";

/**
 * Photo card for a win outside board exams: the photo fills the card and the text sits on a navy
 * shade at the bottom (the same treatment as the gallery tiles), with the level tag top-left.
 */
export default function CoCurricularCard({
  item,
  sizes = "(min-width: 768px) 33vw, 100vw",
  fill = false,
}: {
  item: CoCurricularAchievement;
  sizes?: string;
  /** Take the height of its row instead of a 4:5 shape (home page tabs: matches the board cards). */
  fill?: boolean;
}) {
  const meta = [item.result, item.year, item.campus].filter(Boolean).join(" · ");

  return (
    <article
      className={`on-dark group relative overflow-hidden rounded-lg bg-navy shadow-sm ${
        fill ? "h-full min-h-[300px]" : "aspect-[4/5]"
      }`}
    >
      <Image
        src={item.photo.src}
        alt={item.photo.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        style={{ objectPosition: item.photo.position ?? "center" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/55 via-45% to-transparent" />
      {item.level && (
        <span className="absolute left-3 top-3 rounded-sm bg-navy/85 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-accent">
          {item.level}
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
          {item.category}
        </span>
        <h3 className="font-heading text-xl font-bold leading-snug text-white">{item.title}</h3>
        <span className="h-0.5 w-8 bg-accent" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-white/85">{item.summary}</p>
        {meta && <p className="text-xs font-semibold text-white/70">{meta}</p>}
      </div>
    </article>
  );
}
