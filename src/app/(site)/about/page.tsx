import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldDivider from "@/components/ui/GoldDivider";
import LeaderCard from "@/components/cards/LeaderCard";
import { leadership } from "@/data/leadership";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about The PEACE Group of Schools & Colleges — our founding story, vision, objectives, messages from our Chairman and CEO, and what makes us different.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Our Story"
            title="About The PEACE Group"
            description="Founded in 2001 in Nowshera, growing into a leading educational network across Khyber Pakhtunkhwa."
            align="left"
          />
        </Container>
      </section>

      <section className="bg-white py-16 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-4">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">Our Vision</h2>
            <GoldDivider align="left" />
            <p className="text-base leading-relaxed text-text-secondary md:text-lg">
              The PEACE Group exists to transform the educational environment — from turmoil to
              tranquility, from favoritism to fairness, from corruption to healthy competition, and
              from stagnation to progress.
            </p>
            <p className="text-base leading-relaxed text-text-secondary md:text-lg">
              The PEACE treats all students equally. Here, imparting formal education is done
              through intensive learning methods, and the natural result is the cropping of toppers
              in every discipline — alongside holistic development through sports, international
              competitions, and co-curricular activities.
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {[
                "Provide quality, holistic, technology-driven education",
                "Cultivate independent thinking",
                "Guide students in social behaviour and responsibility",
                "Provide the best professionals to society",
                "Build brotherhood, sympathy, and cooperation",
                "Prepare students for real national development",
              ].map((objective) => (
                <li key={objective} className="flex items-start gap-2 text-sm text-text-secondary">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                  {objective}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-80 w-full overflow-hidden rounded-lg">
            <Image
              src="/gallery/school-1.jpg"
              alt="Haripur Campus students at the start of the 2024 session"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg">
            <Image
              src="/leadership/sana-ullah-khan.jpg"
              alt="Mr. Sana Ullah Khan, Chairman"
              fill
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Chairman&apos;s Message
            </span>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Mr. Sana Ullah Khan
            </h2>
            <GoldDivider align="left" />
            <p className="font-heading text-lg italic leading-relaxed text-navy/90 md:text-xl">
              &ldquo;Education symbolizes a transformative journey — ushering in a wave of positive
              transformation, shaping not only our institution but also influencing the very fabric
              of society.&rdquo;
            </p>
            <p className="text-base leading-relaxed text-text-secondary md:text-lg">
              We encourage every student to embrace education as the catalyst for change — change
              that transcends academic excellence and nurtures a profound transformation in
              behavior and character.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr] lg:items-start">
          <div className="flex flex-col gap-4 lg:order-1">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              CEO&apos;s Message
            </span>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Mr. Ahmad Tashfeen Khan
            </h2>
            <GoldDivider align="left" />
            <p className="font-heading text-lg italic leading-relaxed text-navy/90 md:text-xl">
              &ldquo;Education today is not confined to the traditional classroom or the boundaries
              of textbooks.&rdquo;
            </p>
            <p className="text-base leading-relaxed text-text-secondary md:text-lg">
              Modern education should foster critical thinking, creativity, adaptability, and a
              global perspective — not just exam preparation. It&apos;s a philosophy shaped by his
              own background in an MS in Entrepreneurship in Applied Technologies from the
              University of South Florida.
            </p>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg lg:order-2">
            <Image
              src="/leadership/ahmad-tashfeen-khan.jpg"
              alt="Mr. Ahmad Tashfeen Khan, CEO"
              fill
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section id="leadership" className="scroll-mt-24 bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Our Leadership"
            title="The PEACE Group Executives"
            description="The leaders guiding our campuses and the quality of education across the network."
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((leader) => (
              <LeaderCard key={leader.name} leader={leader} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="What Sets Us Apart"
            title="Our Education Strategy"
            description="A disciplined academic model paired with holistic student development."
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "The Tutorial System",
                body: "Built to establish a bond between the teacher and the taught — identifying each student's dormant strengths and working deliberately to develop them.",
              },
              {
                title: "International Exposure",
                body: "Participation in competitions such as the Copernicus Olympiad and Kangaroo Test broadens our students' horizons.",
              },
              {
                title: "Holistic Development",
                body: "Sports, co-curricular activities, and character-building programs run alongside the academic curriculum.",
              },
              {
                title: "Academic Governance",
                body: "The College Council — senior faculty and the Vice Principal — sets educational policy as the institution's brain trust, consulted before every major decision.",
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col gap-3 border-t-2 border-accent pt-5">
                <h3 className="font-heading text-lg font-bold text-navy">{item.title}</h3>
                <p className="text-sm text-text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="In Our Own Words"
            title="What Makes Us Different"
            description="Sixteen commitments our campuses are built around."
          />
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Experienced, professionally qualified staff",
              "Scholarships and prizes",
              "Daily class performance & attendance reporting",
              "Best available study material",
              "Individual attention",
              "Personality grooming",
              "Result-oriented education",
              "Support for students facing financial hardship",
              "Academic preps",
              "Promoting patriotism",
              "Empathy",
              "Exposure on national & international platforms",
              "Competition with cooperation",
              "A sense of responsibility",
              "Overall development",
              "Co-curricular activities and sports alongside academics",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-accent/50 bg-white px-4 py-1.5 text-sm text-navy"
              >
                {item}
              </span>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
