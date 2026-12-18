import type { NavItem } from "@/lib/types";
import { campuses } from "@/data/campuses";

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  {
    label: "Campuses",
    href: "/campuses",
    panelTitle: "Our Campuses",
    viewAll: { href: "/campuses", label: "View all campuses" },
    panelCols: 4,
    showPin: true,
    children: campuses.map((c) => ({
      label: c.name,
      href: `/campuses/${c.slug}`,
      description: c.region,
    })),
  },
  {
    label: "Student Life",
    href: "/student-affairs",
    panelTitle: "Student Life & Updates",
    viewAll: { href: "/student-affairs", label: "Visit Student Affairs" },
    panelCols: 2,
    showDescription: true,
    children: [
      {
        label: "Student Affairs",
        href: "/student-affairs",
        description: "Attendance, conduct, uniform, and more",
      },
      {
        label: "News & Events",
        href: "/news",
        description: "Latest happenings across PEACE",
      },
      {
        label: "Gallery",
        href: "/gallery",
        description: "Photos from sports and events",
      },
      {
        label: "Achievements",
        href: "/achievements",
        description: "Board toppers and top results",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];
