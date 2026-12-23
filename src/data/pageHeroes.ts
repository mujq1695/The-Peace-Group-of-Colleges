import type { HeroPhoto } from "@/lib/types";

/**
 * The photo beside each inner page's title. Stand-ins from the gallery until the new HD photos
 * arrive: swap the src (keep the alt accurate). Landscape, at least 1600 px wide.
 */
export const pageHeroes = {
  about: { src: "/campuses/mardan.jpg", alt: "The main entrance of the Mardan Campus" },
  academics: {
    src: "/campuses/abbottabad-hill.jpg",
    alt: "The Hill Campus building and courtyard in Abbottabad",
  },
  admissions: {
    src: "/gallery/school-4.jpg",
    alt: "Montessori pupils in red uniforms on their first day, under a Welcome banner",
    position: "center 40%",
  },
  feeStructure: { src: "/campuses/swabi.jpg", alt: "The glass-fronted Swabi Campus building" },
  studentAffairs: {
    src: "/heroes/student-affairs.jpg",
    alt: "Students in PEACE tracksuits lined up on the sports ground behind the campus flag",
    position: "center 70%",
  },
  achievements: {
    src: "/gallery/sports-4.jpg",
    alt: "A PEACE student receiving a trophy on stage",
    position: "center 30%",
  },
  alumni: {
    src: "/gallery/college-2.jpg",
    alt: "A guest shaking hands with a PEACE college student",
    position: "60% center",
  },
  contact: {
    src: "/campuses/abbottabad-silk.jpg",
    alt: "The Silk Campus building and front lawn in Abbottabad",
  },
  campuses: { src: "/campuses/nowshera-kalan.jpg", alt: "The entrance of the Nowshera Kalan Campus" },
  news: {
    src: "/gallery/gala-2.jpg",
    alt: "Young pupils in matching costumes performing at the PEACE gala",
    position: "center 25%",
  },
  gallery: {
    src: "/gallery/school-1.jpg",
    alt: "Students and a teacher gathered on the lawn in front of a PEACE campus",
  },
  faq: {
    src: "/gallery/school-3.jpg",
    alt: "Girls' campus students in front of a building signed Peace Through Education",
    position: "center 20%",
  },
} satisfies Record<string, HeroPhoto>;
