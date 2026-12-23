import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import CampusCard from "@/components/cards/CampusCard";
import PageHero from "@/components/ui/PageHero";
import { pageHeroes } from "@/data/pageHeroes";
import { campuses } from "@/data/campuses";

export const metadata: Metadata = {
  title: "Our Campuses",
  description:
    "Explore all PEACE Group campuses across Khyber Pakhtunkhwa — Abbottabad, Mansehra, Haripur, Mardan, Nowshera, Charsadda, Swabi, and Swat.",
};

export default function CampusesPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow="PEACE Network"
        title="Our Campuses"
        description="11 campuses across eight districts in Khyber Pakhtunkhwa, each upholding the same academic standard."
        photo={pageHeroes.campuses}
      />
      <section className="bg-background pb-16 md:pb-24">
        <Container className="flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {campuses.map((campus) => (
              <CampusCard key={campus.slug} campus={campus} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
