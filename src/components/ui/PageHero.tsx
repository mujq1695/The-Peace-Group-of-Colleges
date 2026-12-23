import Image from "next/image";
import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { HeroPhoto } from "@/lib/types";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  photo: HeroPhoto;
  /** Buttons or links under the description. */
  children?: ReactNode;
};

/**
 * The top of an inner page: title on the left, a photo on the right that fades into the page
 * background ("soft photo edge" in docs/design.md). On phones the photo sits above the title and
 * fades out at its bottom edge.
 */
export default function PageHero({ eyebrow, title, description, photo, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="photo-fade relative h-56 sm:h-72 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[56%]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload
          sizes="(min-width: 768px) 56vw, 100vw"
          className="hero-zoom object-cover"
          style={{ objectPosition: photo.position ?? "center" }}
        />
      </div>
      <Container className="relative flex items-center pb-12 pt-2 md:min-h-[420px] md:py-20 lg:min-h-[460px]">
        <div className="flex flex-col gap-6 md:w-1/2 md:pr-6">
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} align="left" />
          {children}
        </div>
      </Container>
    </section>
  );
}
