import type { Leader } from "@/lib/types";

// "The PEACE Group Executives" from thepeace.edu.pk. Only the Chairman and CEO appear on the site
// (decided 2026-12-23). Photos live in public/leadership/.
export const leadership: Leader[] = [
  {
    name: "Mr. Sana Ullah Khan",
    role: "Chairman",
    organization: "The PEACE Group",
    photo: "/leadership/sana-ullah-khan.jpg",
  },
  {
    name: "Mr. Ahmad Tashfeen Khan",
    role: "CEO",
    organization: "The PEACE Group",
    photo: "/leadership/ahmad-tashfeen-khan.jpg",
  },
];
