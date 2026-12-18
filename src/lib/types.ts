export type CampusContact = {
  phone: string[];
  address: string;
  email?: string;
};

export type SelectOption = {
  value: string;
  label: string;
};

export type Photo = {
  src: string;
  alt: string;
};

export type Campus = {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  programs: string[];
  contact: CampusContact;
  /** First photo is the main one. Empty falls back to PlaceholderImage. */
  photos: Photo[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type Leader = {
  name: string;
  role: string;
  organization: string;
  /** Path under public/. */
  photo: string;
};

export type Alumnus = {
  name: string;
  /** Final class and year, e.g. "F.Sc 2024". */
  classOf: string;
  /** Board position, award, etc. */
  achievement?: string;
  campus?: string;
  /** What they do today: university, job, etc. */
  now?: string;
  /** Path under public/, e.g. "/alumni/full-name.jpg". */
  photo?: string;
};

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
  category: string;
  photo?: Photo;
};

export type Achievement = {
  board: string;
  title: string;
  studentName: string;
  studentDetail: string;
  marks: string;
  exam: string;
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
  | "International Contest"
  | "School Events"
  | "College Events"
  | "Fun Gala"
  | "Co-Curricular"
  | "Sports";

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  title: string;
  src: string;
};

export type CoCurricularActivity = {
  category: "Sports" | "Literary & Cultural";
  name: string;
};

export type PolicyPoint = {
  title: string;
  body: string;
};

export type Uniform = {
  level: string;
  group: "Boys" | "Girls";
  seasons: { season: "Summer" | "Winter"; photo: string; items: string[] }[];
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
