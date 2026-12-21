import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsCard from "@/components/cards/NewsCard";
import { news } from "@/data/news";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Stay updated with the latest happenings, achievements, and events across The PEACE Group.",
};

export default function NewsPage() {
  return (
    <div className="bg-background py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          as="h1"
          eyebrow="Stay Updated"
          title="Latest News & Events"
          description="Moments that define life at The PEACE Group."
          align="left"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {news.map((item) => (
            <NewsCard key={item.slug} item={item} />
          ))}
        </div>
      </Container>
    </div>
  );
}
