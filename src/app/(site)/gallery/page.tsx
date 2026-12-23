import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import { pageHeroes } from "@/data/pageHeroes";
import GalleryGrid from "@/components/sections/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from sports, co-curricular competitions, school and college events, national and international contests, and PEACE fun fairs.",
};

export default function GalleryPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow="Campus Life"
        title="Gallery"
        description="Sports, competitions, campus celebrations, and everything in between — browse by category below."
        photo={pageHeroes.gallery}
      />
      <section className="bg-background pb-16 md:pb-24">
        <Container className="flex flex-col gap-10">
          <GalleryGrid />
        </Container>
      </section>
    </div>
  );
}
