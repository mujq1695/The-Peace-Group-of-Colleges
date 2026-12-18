import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryGrid from "@/components/sections/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from sports, co-curricular competitions, school and college events, national and international contests, and PEACE fun fairs.",
};

export default function GalleryPage() {
  return (
    <div className="bg-background py-16 md:py-24">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          as="h1"
          eyebrow="Campus Life"
          title="Gallery"
          description="Sports, competitions, campus celebrations, and everything in between — browse by category below."
          align="left"
        />
        <GalleryGrid />
      </Container>
    </div>
  );
}
