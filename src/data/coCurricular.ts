import type { CoCurricularAchievement, CoCurricularCategory } from "@/lib/types";

// Wins outside board exams, from the school's own gallery captions and news. Years, results and
// levels are filled in only where a caption states them; ask the school before adding more.
// The first three marked `featured` appear on the home page.
export const coCurricularAchievements: CoCurricularAchievement[] = [
  {
    id: "copernicus-olympiad",
    title: "Copernicus Olympiad, New York",
    category: "Competitions & Olympiads",
    level: "International",
    summary: "A PEACE team represented Pakistan at the Copernicus Olympiad in New York.",
    photo: {
      src: "/achievements/copernicus-olympiad.jpg",
      alt: "Four PEACE students holding Pakistan's flag in New York",
      position: "center 30%",
    },
    featured: true,
  },
  {
    id: "inter-board-sports-gala-2024",
    title: "All Pakistan Inter Board Sports Gala",
    category: "Sports",
    level: "National",
    year: "2024",
    result: "Medallists",
    campus: "Charsadda Campus",
    summary: "Charsadda Campus students brought home medals from the All Pakistan Inter Board Sports Gala.",
    photo: {
      src: "/gallery/national-1.jpg",
      alt: "Three Charsadda Campus students in Sports Carnival 2024 shirts",
      position: "center 25%",
    },
    featured: true,
  },
  {
    id: "international-contest-houston",
    title: "International Contest, Houston",
    category: "Competitions & Olympiads",
    level: "International",
    summary: "PEACE students on stage with Pakistan's flag at the international contest awards ceremony in Houston.",
    photo: {
      src: "/gallery/international-2.jpg",
      alt: "Students with medals holding Pakistan's flag on stage at an awards ceremony",
      position: "45% center",
    },
    featured: true,
  },
  {
    id: "national-football-2024",
    title: "National Football Championship",
    category: "Sports",
    level: "National",
    year: "2024",
    summary: "The PEACE football team with their medals at the National Football Championship.",
    photo: {
      src: "/gallery/national-2.jpg",
      alt: "The PEACE football team with medals and officials in a stadium at night",
    },
  },
  {
    id: "district-badminton-2025",
    title: "District Badminton Singles",
    category: "Sports",
    level: "District",
    year: "2025",
    result: "Winners",
    campus: "Charsadda Campus",
    summary: "Charsadda Campus players won the district badminton singles, organised by the District Sports Office Charsadda.",
    photo: {
      src: "/gallery/sports-7.jpg",
      alt: "Two Charsadda Campus players receiving a trophy behind a Winner banner",
      position: "60% center",
    },
  },
  {
    id: "youth-day-urdu-speech-2025",
    title: "Urdu Speech Award, International Youth Day",
    category: "Debates & Speech",
    year: "2025",
    result: "Award",
    summary: "A PEACE student received the Urdu speech award at the International Youth Day 2025 ceremony.",
    photo: {
      src: "/gallery/college-4.jpg",
      alt: "A PEACE student receiving an award from guests on stage",
      position: "30% center",
    },
  },
  {
    id: "peace-festival-2024-trophy",
    title: "The PEACE Festival Trophy",
    category: "Events & Festivals",
    level: "Inter-campus",
    year: "2024",
    summary: "The winning campus lifted the trophy at the PEACE Festival, the Group's annual inter-campus competition since 2014.",
    photo: {
      src: "/gallery/cocurricular-5.jpg",
      alt: "Students and guests holding the PEACE Festival 2024 trophy on stage",
    },
  },
  {
    id: "bilingual-speeches",
    title: "Bilingual Speeches",
    category: "Debates & Speech",
    level: "Inter-campus",
    campus: "Charsadda and Swabi",
    summary: "Speakers from Charsadda and Swabi faced off in the bilingual speech contest at the PEACE Festival.",
    photo: {
      src: "/gallery/cocurricular-1.jpg",
      alt: "A Charsadda student and a Swabi student speaking at PEACE lecterns",
      position: "40% center",
    },
  },
];

export const coCurricularCategories: CoCurricularCategory[] = [
  "Sports",
  "Competitions & Olympiads",
  "Debates & Speech",
  "Events & Festivals",
];
