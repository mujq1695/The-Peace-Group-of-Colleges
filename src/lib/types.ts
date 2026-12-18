export type CampusContact = {
  phone: string[];
  address: string;
  email?: string;
};

export type Campus = {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  programs: string[];
  contact: CampusContact;
  heroImageLabel: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
  category: string;
};

export type Achievement = {
  board: string;
  title: string;
  studentName: string;
  studentDetail: string;
  marks: string;
  grade: string;
  note: string;
  icon: "trophy" | "medal" | "award";
};

export type FaqCategory = "Admissions" | "Academics" | "Campus Life" | "Fees";

export type FaqItem = {
  category: FaqCategory;
  question: string;
  answer: string;
};

export type SearchGroup = "Pages" | "Campuses" | "News" | "Achievements";

export type SearchEntry = {
  title: string;
  description: string;
  href: string;
  group: SearchGroup;
};

export type GalleryCategory =
  | "National Contest"
  | "School Events"
  | "College Events"
  | "Fun Gala"
  | "Co-Curricular"
  | "Sports";

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  title: string;
};

export type CoCurricularActivity = {
  category: "Sports" | "Literary & Cultural";
  name: string;
};

export type PolicyPoint = {
  title: string;
  body: string;
};

export type UniformSet = {
  level: string;
  season: "Summer" | "Winter";
  items: string[];
};

export type ProcessStep = {
  step: string;
  title: string;
  body: string;
};

export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
  /** Dropdown panel heading, e.g. "Our Campuses". Defaults to the item's own label. */
  panelTitle?: string;
  /** "View all" link under the dropdown panel. Omit to hide it. */
  viewAll?: { href: string; label: string };
  /** Grid columns in the dropdown panel. Default 4 (campus-style). */
  panelCols?: 2 | 3 | 4;
  /** Show the gold pin icon next to each child (campus-style). Default false. */
  showPin?: boolean;
  /** Show each child's description line (non-campus dropdowns). Default false. */
  showDescription?: boolean;
};
