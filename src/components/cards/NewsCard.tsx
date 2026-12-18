import Image from "next/image";
import Link from "next/link";
import { PiCalendarBlank } from "react-icons/pi";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import type { NewsItem } from "@/lib/types";

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <Link
      href={`/news/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-white transition-shadow hover:shadow-sm"
    >
      <div className="relative h-44 w-full">
        {item.photo ? (
          <Image
            src={item.photo.src}
            alt={item.photo.alt}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <PlaceholderImage label={item.category} className="h-full w-full" />
        )}
        <div
          className="on-dark absolute left-0 top-0 flex h-12 w-12 items-start justify-start bg-navy"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        >
          <span className="mt-1.5 ml-1.5 h-2 w-2 rotate-45 bg-accent" aria-hidden="true" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent">
          <PiCalendarBlank size={13} className="text-accent" aria-hidden="true" />
          {formatDate(item.date)}
        </span>
        <h3 className="font-heading text-base font-bold text-navy group-hover:text-accent">
          {item.title}
        </h3>
        <p className="text-sm text-text-secondary">{item.excerpt}</p>
        <span className="mt-1 text-sm font-semibold text-accent">Read More →</span>
      </div>
    </Link>
  );
}
