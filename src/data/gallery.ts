import type { GalleryCategory, GalleryItem } from "@/lib/types";

// Captions are grounded in real PEACE events; actual photography pending.
// "Fun Gala" is our best reading of the real site's "Fungala" category — confirm exact name/intent with the school.
export const galleryCategories: GalleryCategory[] = [
  "Sports",
  "Co-Curricular",
  "School Events",
  "College Events",
  "National Contest",
  "Fun Gala",
];

export const galleryItems: GalleryItem[] = [
  { id: "sports-1", category: "Sports", title: "The PEACE Festival — Cricket Final" },
  { id: "sports-2", category: "Sports", title: "District-Level Badminton Championship 2025" },
  { id: "sports-3", category: "Sports", title: "Annual Athletics Day" },
  { id: "sports-4", category: "Sports", title: "The PEACE Festival — Tug of War" },

  { id: "cocurricular-1", category: "Co-Curricular", title: "Bilingual Speech Competition" },
  { id: "cocurricular-2", category: "Co-Curricular", title: "Qirat & Naat Competition" },
  { id: "cocurricular-3", category: "Co-Curricular", title: "Inter-Campus Quiz Final" },

  { id: "school-1", category: "School Events", title: "14 August Independence Day Celebrations" },
  { id: "school-2", category: "School Events", title: "International Youth Day 2025" },
  { id: "school-3", category: "School Events", title: "Plantation & Environment Awareness Drive" },

  { id: "college-1", category: "College Events", title: "F.Sc Orientation Week" },
  { id: "college-2", category: "College Events", title: "Senior Farewell Ceremony" },
  { id: "college-3", category: "College Events", title: "HSSC Result Celebrations" },

  { id: "national-1", category: "National Contest", title: "Copernicus Olympiad Participation" },
  { id: "national-2", category: "National Contest", title: "Kangaroo Test Achievers" },
  { id: "national-3", category: "National Contest", title: "National Science Talent Contest" },
  { id: "national-4", category: "National Contest", title: "Board Toppers' Recognition Ceremony" },

  { id: "gala-1", category: "Fun Gala", title: "Annual Fun Gala — Carnival Day" },
  { id: "gala-2", category: "Fun Gala", title: "Food & Craft Stalls" },
  { id: "gala-3", category: "Fun Gala", title: "Prize Distribution Ceremony" },
];
