import type { SearchEntry } from "@/lib/types";
import { campuses } from "@/data/campuses";
import { news } from "@/data/news";
import { achievements } from "@/data/achievements";

const PAGE_ENTRIES: SearchEntry[] = [
  { title: "About Us", description: "Our vision, Chairman's and CEO's messages", href: "/about", group: "Pages" },
  { title: "Leadership", description: "Chairman, CEO, and Chief Executive", href: "/about#leadership", group: "Pages" },
  { title: "Academics", description: "Montessori to F.Sc curriculum and teaching model", href: "/academics", group: "Pages" },
  { title: "Admissions", description: "Process, requirements, and how to apply", href: "/admissions", group: "Pages" },
  { title: "Apply Online", description: "Admission application form for every campus", href: "/apply", group: "Pages" },
  { title: "Track My Application", description: "Check the status of an application you submitted", href: "/track", group: "Pages" },
  { title: "Fee Structure", description: "Payment schedule and fee policies", href: "/admissions/fee-structure", group: "Pages" },
  { title: "Student Affairs", description: "Attendance, results, conduct, uniform, withdrawal", href: "/student-affairs", group: "Pages" },
  { title: "Campuses", description: "All 11 PEACE campuses across Khyber Pakhtunkhwa", href: "/campuses", group: "Pages" },
  { title: "Gallery", description: "Photos from sports, events, and competitions", href: "/gallery", group: "Pages" },
  { title: "News & Events", description: "Latest happenings across PEACE", href: "/news", group: "Pages" },
  { title: "Achievements", description: "Board toppers and top results", href: "/achievements", group: "Pages" },
  { title: "FAQ", description: "Common questions about admissions, academics, fees", href: "/faq", group: "Pages" },
  { title: "Alumni", description: "Reconnect with PEACE", href: "/alumni", group: "Pages" },
  { title: "Contact", description: "Reach our head office or a campus", href: "/contact", group: "Pages" },
];

const CAMPUS_ENTRIES: SearchEntry[] = campuses.map((campus) => ({
  title: campus.name,
  description: campus.tagline,
  href: `/campuses/${campus.slug}`,
  group: "Campuses",
}));

const NEWS_ENTRIES: SearchEntry[] = news.map((item) => ({
  title: item.title,
  description: item.excerpt,
  href: `/news/${item.slug}`,
  group: "News",
}));

const ACHIEVEMENT_ENTRIES: SearchEntry[] = achievements.map((item) => ({
  title: `${item.studentName}: ${item.title}`,
  description: `${item.board}, ${item.exam}`,
  href: "/achievements",
  group: "Achievements",
}));

export const searchIndex: SearchEntry[] = [
  ...PAGE_ENTRIES,
  ...CAMPUS_ENTRIES,
  ...NEWS_ENTRIES,
  ...ACHIEVEMENT_ENTRIES,
];
