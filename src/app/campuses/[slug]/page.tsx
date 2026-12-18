import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import JsonLd from "@/components/seo/JsonLd";
import { campuses, getCampusBySlug } from "@/data/campuses";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return campuses.map((campus) => ({ slug: campus.slug }));
}

// The entire page is campus-specific — no shared shell worth prefetching across links.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const campus = getCampusBySlug(slug);
  if (!campus) return {};

  return {
    title: campus.name,
    description: campus.description,
  };
}

export default async function CampusDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const campus = getCampusBySlug(slug);
  if (!campus) notFound();

  const [mainPhoto, ...morePhotos] = campus.photos;

  const campusJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: `${SITE_NAME} — ${campus.name}`,
    parentOrganization: { "@type": "EducationalOrganization", name: SITE_NAME, url: SITE_URL },
    url: `${SITE_URL}/campuses/${campus.slug}`,
    description: campus.description,
    telephone: campus.contact.phone[0],
    image: mainPhoto && `${SITE_URL}${mainPhoto.src}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: campus.contact.address,
      addressRegion: "Khyber Pakhtunkhwa",
      addressCountry: "PK",
    },
  };

  return (
    <div>
      <JsonLd data={campusJsonLd} />
      <section className="on-dark relative bg-navy">
        {mainPhoto ? (
          <Image
            src={mainPhoto.src}
            alt={mainPhoto.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <PlaceholderImage label="" className="absolute inset-0 h-full w-full" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/20" />
        <Container className="relative z-10 flex min-h-[340px] flex-col justify-center gap-3 py-20">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {campus.region}
          </span>
          <h1 className="font-heading text-4xl font-bold text-white md:text-5xl">{campus.name}</h1>
          <span className="h-1 w-16 bg-accent" aria-hidden="true" />
          <p className="max-w-xl text-white/80">{campus.tagline}</p>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">About This Campus</h2>
            <GoldDivider align="left" />
            <p className="text-base leading-relaxed text-text-secondary md:text-lg">
              {campus.description}
            </p>

            {morePhotos.map((photo) => (
              <div key={photo.src} className="relative aspect-[9/4] w-full overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 800px, 100vw"
                  className="object-cover"
                />
              </div>
            ))}

            <h3 className="mt-4 font-heading text-xl font-bold text-navy">Programs Offered</h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {campus.programs.map((program) => (
                <li
                  key={program}
                  className="flex items-center gap-3 rounded-md border border-border bg-white px-4 py-3 text-sm text-navy"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden="true" />
                  {program}
                </li>
              ))}
            </ul>
          </div>

          <aside className="flex flex-col gap-6 self-start rounded-lg border border-border bg-white p-6">
            <h3 className="font-heading text-lg font-bold text-navy">Campus Contact</h3>
            <GoldDivider align="left" />
            <div className="flex flex-col gap-3 text-sm text-text-secondary">
              <p>{campus.contact.address}</p>
              {campus.contact.phone.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                  className="font-semibold text-navy hover:text-accent"
                >
                  {phone}
                </a>
              ))}
              {campus.contact.email && (
                <a
                  href={`mailto:${campus.contact.email}`}
                  className="font-semibold text-navy hover:text-accent"
                >
                  {campus.contact.email}
                </a>
              )}
            </div>
            <Button href={`/apply?campus=${campus.slug}`} className="w-full">
              Apply to This Campus <span aria-hidden="true">→</span>
            </Button>
          </aside>
        </Container>
      </section>
    </div>
  );
}
