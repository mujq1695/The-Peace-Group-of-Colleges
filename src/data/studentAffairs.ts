import type { CoCurricularActivity, PolicyPoint, ProcessStep, UniformSet } from "@/lib/types";

export const coCurricularActivities: CoCurricularActivity[] = [
  { category: "Sports", name: "Cricket" },
  { category: "Sports", name: "Football" },
  { category: "Sports", name: "Volleyball" },
  { category: "Sports", name: "Basketball" },
  { category: "Sports", name: "Athletics" },
  { category: "Sports", name: "Badminton" },
  { category: "Sports", name: "Tug of War" },
  { category: "Literary & Cultural", name: "Bilingual Speech Competitions" },
  { category: "Literary & Cultural", name: "Quiz Competitions" },
  { category: "Literary & Cultural", name: "Qirat & Naat Competitions" },
  { category: "Literary & Cultural", name: "Bait Bazi" },
  { category: "Literary & Cultural", name: "Bilingual Essay Writing" },
];

export const attendancePolicy: PolicyPoint[] = [
  {
    title: "Our Standard",
    body: "We hold ourselves to 100% attendance — beyond the Board's own 75% minimum — because consistent presence is central to character building and academic results.",
  },
  {
    title: "Requesting Leave",
    body: "Leave requests must be submitted in writing and signed by a parent or guardian; verbal requests aren't accepted. Medical leave requires a prescription and certificate within two days.",
  },
  {
    title: "Continued Enrollment",
    body: "Attendance is reviewed regularly, and sustained unexcused absence can affect a student's continued enrollment — your campus office can walk you through the full policy.",
  },
];

export const resultsPolicy: PolicyPoint[] = [
  {
    title: "Result Cards",
    body: "A detailed result card — covering academics, co-curricular participation, and personality development — is issued to parents after every examination.",
  },
  {
    title: "Promotion Requirements",
    body: "Promotion to the next class requires a minimum 50% aggregate, with every subject passed.",
  },
  {
    title: "Board Exam Eligibility",
    body: "Students in Classes IX–XII must reach a 70% threshold per subject on Send-up and Detention tests to have their Board examination forms submitted.",
  },
];

export const ptmPolicy: PolicyPoint[] = [
  {
    title: "Purpose",
    body: "PTMs give parents a direct channel to review academic progress, attendance, and conduct with class teachers — held in the student's presence for maximum impact.",
  },
  {
    title: "Frequency",
    body: "Held after each of the first three terminal examinations through the academic session.",
  },
  {
    title: "Staying Engaged",
    body: "We ask parents to maintain regular contact with their child's campus and keep contact details current — consistent engagement is part of a family's partnership with us in the student's progress.",
  },
];

export const conductPolicy: PolicyPoint[] = [
  {
    title: "Respect & Fairness",
    body: "In keeping with our founding philosophy, every student is treated equally — discipline is applied consistently, without favoritism.",
  },
  {
    title: "Punctuality",
    body: "Students are expected to arrive on time and be prepared for the full academic day.",
  },
  {
    title: "Academic Integrity",
    body: "Honesty in assessments and coursework is taken seriously and is central to the intensive learning culture PEACE is built on.",
  },
  {
    title: "Campus Property",
    body: "Students share responsibility for the care of campus facilities, books, and equipment provided to them.",
  },
  {
    title: "Campus Identification",
    body: "Students carry their campus ID card during school hours — it's how we keep every campus a known, accountable community.",
  },
  {
    title: "A Safe Campus",
    body: "Weapons, narcotics, and similar prohibited items have no place on any PEACE campus, full stop.",
  },
];

export const uniformDetails: UniformSet[] = [
  {
    level: "Montessori",
    season: "Summer",
    items: [
      "White half-sleeve shirt, checked collar, school badge on pocket",
      "Checked shorts",
      "White socks",
      "Black laced shoes",
    ],
  },
  {
    level: "Montessori",
    season: "Winter",
    items: [
      "White full-sleeve shirt, checked collar, school badge on pocket",
      "Navy blue pants with blue school belt",
      "Black socks, black laced shoes",
      "Red cap, red sleeveless V-neck pullover",
      "Red jacket (provided by the campus)",
    ],
  },
  {
    level: "Classes 1st–10th",
    season: "Summer",
    items: [
      "White half-sleeve shirt with school badge on pocket",
      "Gray pants with blue school belt",
      "Black socks, black Oxford laced shoes",
    ],
  },
  {
    level: "Classes 1st–10th",
    season: "Winter",
    items: [
      "White full-sleeve shirt with school badge on pocket",
      "Gray pants with blue school belt, school tie, blue cap",
      "Black socks, black Oxford laced shoes",
      "Red sleeveless V-neck pullover",
      "Navy blue blazer with school badge (provided by the campus)",
    ],
  },
];

export const withdrawalSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Submit Written Notice",
    body: "Provide written notice of withdrawal to your campus office — a minimum notice period applies before the withdrawal takes effect.",
  },
  {
    step: "02",
    title: "Clear Outstanding Dues",
    body: "Settle any outstanding tuition or campus dues — fees already paid, including advance payments, are non-refundable.",
  },
  {
    step: "03",
    title: "Return School Property",
    body: "Return any issued textbooks, library materials, or equipment belonging to the campus.",
  },
  {
    step: "04",
    title: "Receive Transfer Certificate",
    body: "Once dues and returns are cleared, the campus will issue the student's transfer/discharge certificate.",
  },
];
