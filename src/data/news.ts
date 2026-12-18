import type { NewsItem } from "@/lib/types";

export const news: NewsItem[] = [
  {
    slug: "independence-day-2026",
    title: "14 August — Pakistan Independence Day Celebrations",
    date: "2026-08-14",
    excerpt:
      "Campuses across the PEACE network marked Independence Day with flag-hoisting ceremonies, tableaus, and patriotic programs.",
    body: [
      "Students and faculty across PEACE campuses came together to celebrate Pakistan's Independence Day with flag-hoisting ceremonies, national songs, and tableaus depicting the country's history.",
      "The celebrations reflected PEACE's commitment to instilling civic pride and national values alongside academic excellence.",
    ],
    category: "Events",
  },
  {
    slug: "the-peace-festival",
    title: "The PEACE Festival — Inter-Campus Sports & Co-Curricular Competition",
    date: "2026-03-01",
    excerpt:
      "An annual inter-campus event since 2014, bringing together students from all PEACE campuses for sports and co-curricular competitions.",
    body: [
      "The PEACE Festival, held annually since 2014, is the Group's flagship inter-campus event, bringing students from every campus together for a week of competition.",
      "Sports events include Cricket, Football, Volleyball, Athletics, Basketball, Tug of War, and Badminton, while co-curricular competitions cover bilingual speeches, Quiz, Qirat, and Naat.",
    ],
    category: "Events",
  },
  {
    slug: "international-youth-day-2025",
    title: "International Youth Day 2025 — Student Achievements",
    date: "2025-08-12",
    excerpt:
      "PEACE recognized student achievements across academics, sports, and co-curricular activities on International Youth Day.",
    body: [
      "PEACE campuses marked International Youth Day by honouring students who excelled in academics, sports, and co-curricular pursuits over the past year.",
    ],
    category: "Achievements",
  },
];

export function getNewsBySlug(slug: string) {
  return news.find((n) => n.slug === slug);
}
