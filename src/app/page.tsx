import Hero from "@/components/sections/Hero";
import WelcomeIntro from "@/components/sections/WelcomeIntro";
import StatsBar from "@/components/sections/StatsBar";
import VideoSection from "@/components/sections/VideoSection";
import CommunitySection from "@/components/sections/CommunitySection";
import WhyChoosePeace from "@/components/sections/WhyChoosePeace";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CampusCard from "@/components/cards/CampusCard";
import AchievementCard from "@/components/cards/AchievementCard";
import NewsCard from "@/components/cards/NewsCard";
import { campuses } from "@/data/campuses";
import { achievements } from "@/data/achievements";
import { news } from "@/data/news";

export default function Home() {
  const featuredCampuses = campuses.slice(0, 4);
  const featuredAchievements = achievements.slice(0, 3);
  const latestNews = news.slice(0, 3);

  return (
    <>
      <Hero />
      <WelcomeIntro />

      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Where We Teach"
            title="Our Campuses"
            description="11 campuses across Khyber Pakhtunkhwa, each delivering the same disciplined, intensive academic model."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCampuses.map((campus) => (
              <CampusCard key={campus.slug} campus={campus} />
            ))}
          </div>
          <div className="flex justify-center">
            <Button href="/campuses" variant="secondary">
              View All Campuses
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            showMark
            eyebrow="Celebrating Excellence"
            title="Our Achievements"
            description="Inspiring futures through consistent, top-tier board results across our network."
          />
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3">
            {featuredAchievements.map((achievement) => (
              <AchievementCard key={achievement.studentName} achievement={achievement} />
            ))}
          </div>
          <div className="flex justify-center">
            <Button href="/achievements" variant="secondary">
              View All Achievements
            </Button>
          </div>
        </Container>
      </section>

      <StatsBar />

      <VideoSection />

      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Stay Updated"
            title="Latest News & Events"
            description="Moments that define life across the PEACE network."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestNews.map((item) => (
              <NewsCard key={item.slug} item={item} />
            ))}
          </div>
          <div className="flex justify-center">
            <Button href="/news" variant="secondary">
              View All News &amp; Events
            </Button>
          </div>
        </Container>
      </section>

      <CommunitySection />

      <WhyChoosePeace />
    </>
  );
}
