import type { Achievement } from "@/lib/types";

// NOTE: marks/grade are placeholders pending confirmed figures from each board.
// Student name/roll are deliberately generic placeholders ("Student Name", "Roll No.
// XXXXXX") — we don't have real topper names/roll numbers, and inventing specific-sounding
// ones would misrepresent placeholder data as real. Replace with real names once confirmed.
//
// Grouped by the real BISE board that serves each campus's district:
// - BISE Abbottabad: Abbottabad (Hill/Silk), Haripur, Mansehra
// - BISE Mardan: Mardan, Nowshera (Cantt/GT Road/Kalan), Charsadda, Swabi
// - BISE Swat: Swat
export const achievements: Achievement[] = [
  {
    board: "Abbottabad Board",
    title: "1st Position — Abbottabad Board",
    studentName: "Student Name",
    studentDetail: "(Roll No. XXXXXX)",
    marks: "1083 / 1100",
    grade: "(A+ Grade)",
    note: "Outstanding result. Proud moment.",
    icon: "trophy",
  },
  {
    board: "Abbottabad Board",
    title: "2nd Position — Abbottabad Board",
    studentName: "Student Name",
    studentDetail: "(Roll No. XXXXXX)",
    marks: "1065 / 1100",
    grade: "(A+ Grade)",
    note: "Excellence sustained, year after year.",
    icon: "medal",
  },
  {
    board: "Mardan Board",
    title: "1st Position — Mardan Board",
    studentName: "Student Name",
    studentDetail: "(Roll No. XXXXXX)",
    marks: "1071 / 1100",
    grade: "(A+ Grade)",
    note: "Dedication. Discipline. Distinction.",
    icon: "trophy",
  },
  {
    board: "Mardan Board",
    title: "2nd Position — Mardan Board",
    studentName: "Student Name",
    studentDetail: "(Roll No. XXXXXX)",
    marks: "1058 / 1100",
    grade: "(A+ Grade)",
    note: "A result built on consistent hard work.",
    icon: "medal",
  },
  {
    board: "Swat Board",
    title: "1st Position — Swat Board",
    studentName: "Student Name",
    studentDetail: "(Roll No. XXXXXX)",
    marks: "1049 / 1100",
    grade: "(A+ Grade)",
    note: "Carrying the PEACE standard into Swat.",
    icon: "trophy",
  },
  {
    board: "Across Multiple Boards",
    title: "Top Positions Across Boards",
    studentName: "Student Name",
    studentDetail: "(Representative Topper)",
    marks: "Top 10",
    grade: "Positions in Various Boards",
    note: "Consistent excellence. Proven legacy.",
    icon: "award",
  },
];
