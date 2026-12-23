import type { Announcement, Notice } from "@/lib/types";

/**
 * The scrolling bar under the header. Keep each message short (about 120 characters).
 * An empty list hides the bar. Moves to the portal when the content editor is built.
 */
export const announcements: Announcement[] = [
  { text: "Admissions open for Session 2026-2027, Montessori to Intermediate", href: "/apply" },
  { text: "Already applied? Check your application status online", href: "/track" },
  { text: "11 campuses across Khyber Pakhtunkhwa: find the one nearest you", href: "/campuses" },
  { text: "Read the fee policy and payment schedule before applying", href: "/admissions/fee-structure" },
];

/** The notice shown once when someone opens the site. Set active to false to turn it off. */
export const notice: Notice = {
  id: "admissions-2026-27",
  active: true,
  title: "Admissions Open: Session 2026-2027",
  body: "Applications are open at all PEACE campuses, from Montessori to Intermediate. Apply online in a few minutes and track your application with your reference number.",
  image: {
    src: "/gallery/school-4.jpg",
    alt: "Montessori pupils in red uniforms on their first day, under a Welcome banner",
  },
  action: { label: "Apply Now", href: "/apply" },
};
