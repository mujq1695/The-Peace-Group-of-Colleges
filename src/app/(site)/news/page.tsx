import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import NewsCard from "@/components/cards/NewsCard";
import PageHero from "@/components/ui/PageHero";
import { pageHeroes } from "@/data/pageHeroes";
import { news } from "@/data/news";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Stay updated with the latest happenings, achievements, and events across The PEACE Group.",
};

export default function NewsPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow="Stay Updated"
        title="Latest News & Events"
        description="Moments that define life at The PEACE Group."
        photo={pageHeroes.news}
      />
      <section className="bg-background pb-16 md:pb-24">
        <Container className="flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {news.map((item) => (
              <NewsCard key={item.slug} item={item} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
