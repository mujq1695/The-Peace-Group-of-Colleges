import type { Alumnus } from "@/lib/types";

// Real graduates only. The "Our Alumni" section on /alumni is hidden while this list is empty.
// To add someone, put their photo in public/alumni/ and add an entry. `achievement`, `campus`,
// `now` (what they do today) and `photo` are optional.
// Names, positions and marks below come from the school's F.Sc Result 2024 poster.
export const alumni: Alumnus[] = [
  {
    name: "Shahzadi Maryam",
    classOf: "F.Sc 2024",
    achievement: "1st position in Computer Science, Abbottabad Board (1121 marks)",
    photo: "/alumni/shahzadi-maryam.jpg",
  },
  {
    name: "Haya Ali",
    classOf: "F.Sc 2024",
    achievement: "1st position in Pre-Engineering, Abbottabad Board (1112 marks)",
    photo: "/alumni/haya-ali.jpg",
  },
  {
    name: "Shehryar Ahmad",
    classOf: "F.Sc 2024",
    achievement: "2nd position in Pre-Engineering, Abbottabad Board (1111 marks)",
    photo: "/alumni/shehryar-ahmad.jpg",
  },
];
