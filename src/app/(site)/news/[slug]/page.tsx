import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import GoldDivider from "@/components/ui/GoldDivider";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import JsonLd from "@/components/seo/JsonLd";
import { news, getNewsBySlug } from "@/data/news";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

// The entire page is article-specific — no shared shell worth prefetching across links.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) return {};

  return { title: item.title, description: item.excerpt };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    datePublished: item.date,
    description: item.excerpt,
    articleSection: item.category,
    publisher: { "@type": "EducationalOrganization", name: SITE_NAME, url: SITE_URL },
    url: `${SITE_URL}/news/${item.slug}`,
  };

  return (
    <div className="bg-background py-16 md:py-24">
      <JsonLd data={articleJsonLd} />
      <Container className="mx-auto flex max-w-3xl flex-col gap-8">
        <Link href="/news" className="text-sm font-semibold text-accent hover:text-navy">
          ← Back to News &amp; Events
        </Link>

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {formatDate(item.date)} · {item.category}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-navy md:text-4xl">
            {item.title}
          </h1>
          <div className="mt-4">
            <GoldDivider align="left" />
          </div>
        </div>

        {item.photo ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={item.photo.src}
              alt={item.photo.alt}
              fill
              preload
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <PlaceholderImage label={item.category} className="aspect-video w-full rounded-lg" />
        )}

        <div className="flex flex-col gap-4 text-base leading-relaxed text-text-secondary md:text-lg">
          {item.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </div>
  );
}
