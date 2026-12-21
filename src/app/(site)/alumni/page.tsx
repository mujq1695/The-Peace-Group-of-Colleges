import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";
import AlumniCard from "@/components/cards/AlumniCard";
import { alumni } from "@/data/alumni";

export const metadata: Metadata = {
  title: "Alumni",
  description:
    "Reconnect with The PEACE Group of Schools & Colleges — share your story and stay part of the PEACE community.",
};

export default function AlumniPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Stay Connected"
            title="PEACE Alumni"
            description="Founded in 2001, our earliest graduating classes are now out in the world — and we'd love to stay in touch."
            align="left"
          />
        </Container>
      </section>

      {alumni.length > 0 && (
        <section className="bg-background pb-16 md:pb-24">
          <Container>
            <h2 className="mb-4 font-heading text-2xl font-bold text-navy md:text-3xl">Our Alumni</h2>
            <GoldDivider align="left" />
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {alumni.map((alumnus) => (
                <AlumniCard key={`${alumnus.name}-${alumnus.classOf}`} alumnus={alumnus} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-white py-16 md:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              A Growing Network
            </h2>
            <GoldDivider align="left" />
            <p className="text-base leading-relaxed text-text-secondary md:text-lg">
              Over 20 years, PEACE has grown from a single campus in Nowshera into a network across
              Khyber Pakhtunkhwa — and so has the number of students who&apos;ve passed through our
              classrooms and gone on to university, careers, and beyond.
            </p>
            <p className="text-base leading-relaxed text-text-secondary md:text-lg">
              We&apos;re building a more formal way to stay connected with our graduates. For now,
              the best way to reach us is directly — and we&apos;d genuinely like to hear where
              you&apos;ve ended up.
            </p>
            <p className="text-sm text-text-secondary">
              Curious about the results PEACE students have produced over the years?{" "}
              <Link href="/achievements" className="font-semibold text-accent hover:text-navy">
                See our Achievements →
              </Link>
            </p>
          </div>

          <div className="flex flex-col gap-4 rounded-lg border border-border bg-background p-8">
            <h3 className="font-heading text-xl font-bold text-navy">Share Your Story</h3>
            <GoldDivider align="left" />
            <p className="text-sm text-text-secondary md:text-base">
              Tell us which campus you attended, what year you graduated, and what you&apos;re up
              to now — we read every message.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
              <Button href="mailto:info@thepeace.edu.pk?subject=Alumni%20Story">
                Email Us Your Story
              </Button>
              <Button href="https://api.whatsapp.com/send?phone=923423131444" external variant="secondary">
                Message on WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
