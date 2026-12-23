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

/** The photo beside an inner page's title (components/ui/PageHero.tsx). */
export type HeroPhoto = Photo & {
  /** CSS object-position, to keep faces in frame when the photo is cropped. Default "center". */
  position?: string;
};

/** One message in the scrolling announcement bar. */
export type Announcement = {
  text: string;
  /** Optional link: a page on this site ("/apply") or a full address. */
  href?: string;
};

/** The notice that opens once when someone first visits the site. */
export type Notice = {
  /** Change this whenever the notice changes, so visitors who closed the old one see the new one. */
  id: string;
  active: boolean;
  title: string;
  body: string;
  image?: Photo;
  action?: { label: string; href: string };
};

export type CoCurricularCategory =
  | "Sports"
  | "Competitions & Olympiads"
  | "Debates & Speech"
  | "Events & Festivals";

export type AchievementLevel = "International" | "National" | "District" | "Inter-campus";

/** A win outside board exams: sports, olympiads, speeches, festivals (data/coCurricular.ts). */
export type CoCurricularAchievement = {
  id: string;
  title: string;
  category: CoCurricularCategory;
  level?: AchievementLevel;
  /** Only when known; never guessed. */
  year?: string;
  /** e.g. "Winners", "Gold Medal", "1st Position". Only when known. */
  result?: string;
  campus?: string;
  summary: string;
  photo: HeroPhoto;
  /** Shown on the home page (first three). */
  featured?: boolean;
};

/** One figure in the achievements "Wall of Fame" band (data/achievementHighlights.ts). */
export type AchievementHighlight = {
  icon: "trophy" | "crown" | "globe" | "medal";
  value: string;
  label: string;
  detail: string;
  /** Section of /achievements it leads to. */
  href: string;
};
