import type { Campus } from "@/lib/types";

const PROGRAMS = [
  "Montessori (Junior / Senior / Advance)",
  "Primary (1st–5th)",
  "Middle (6th–8th)",
  "Matriculation (9th–10th)",
  "Intermediate — Pre-Medical / Pre-Engineering / I.C.S",
];

export const campuses: Campus[] = [
  {
    slug: "abbottabad-hill",
    name: "Abbottabad — Hill Campus",
    region: "Abbottabad",
    tagline: "Our founding-era flagship campus in Abbottabad",
    description:
      "Located on Mehtab Abbasi Road, the Hill Campus is one of PEACE's established Abbottabad campuses, offering a full academic track from Montessori through Intermediate with a strong record of board toppers.",
    programs: PROGRAMS,
    contact: {
      phone: ["0342-3131444", "0992-406107-8"],
      address: "Mehtab Abbasi Road, Mirpur, Abbottabad, KP",
      email: "fdo.hill@thepeace.edu.pk",
    },
    photos: [
      { src: "/campuses/abbottabad-hill.jpg", alt: "The Hill Campus building and courtyard in Abbottabad" },
    ],
  },
  {
    slug: "abbottabad-silk",
    name: "Abbottabad — Silk Campus",
    region: "Abbottabad",
    tagline: "PEACE's second Abbottabad campus",
    description:
      "The Silk Campus extends PEACE's presence in Abbottabad, delivering the same rigorous academic standards and co-curricular programming as our other campuses.",
    programs: PROGRAMS,
    contact: {
      phone: ["0317-3131444", "0992-408124"],
      address: "Mir Alam Town, Jhangi, Abbottabad, KP",
      email: "fdo.silk@thepeace.edu.pk",
    },
    photos: [
      { src: "/campuses/abbottabad-silk.jpg", alt: "The Silk Campus building and front lawn in Abbottabad" },
    ],
  },
  {
    slug: "mansehra",
    name: "Mansehra Campus",
    region: "Mansehra",
    tagline: "Serving Mansehra district since inception",
    description:
      "PEACE Mansehra offers boys' and girls' sections with a focus on disciplined academics and holistic student development.",
    programs: PROGRAMS,
    contact: {
      phone: ["0316-4141333", "0997-392344"],
      address: "Sharah-e-Resham, Opp. Govt. Commerce College, Mansehra, KP",
      email: "fdo.mansehra@thepeace.edu.pk",
    },
    photos: [
      { src: "/campuses/mansehra.jpg", alt: "The girls' campus building in Mansehra" },
      { src: "/campuses/mansehra-2.jpg", alt: "The boys' campus building in Mansehra" },
    ],
  },
  {
    slug: "haripur",
    name: "Haripur Campus",
    region: "Haripur",
    tagline: "Quality education in the heart of Haripur",
    description:
      "PEACE Haripur brings our full academic track to Haripur district, with experienced faculty and a strong tutorial system.",
    programs: PROGRAMS,
    contact: {
      phone: ["0336-4141333", "0995-627211-12"],
      address: "Opposite Sabzi Mandi, Darwesh, Haripur, KP",
      email: "fdo.haripur@thepeace.edu.pk",
    },
    photos: [
      { src: "/campuses/haripur.jpg", alt: "The Haripur Campus building seen across its sports ground" },
    ],
  },
  {
    slug: "mardan",
    name: "Mardan Campus",
    region: "Mardan",
    tagline: "A consistent source of board toppers",
    description:
      "PEACE Mardan has produced some of the Group's top HSSC and SSC results, backed by an intensive learning environment.",
    programs: PROGRAMS,
    contact: {
      phone: ["0342-4141999", "0937-871979"],
      address: "Dosehra Chowk, Mill Road, Mardan, KP",
      email: "fdo.mardan@thepeace.edu.pk",
    },
    photos: [
      { src: "/campuses/mardan.jpg", alt: "The main entrance of the Mardan Campus" },
    ],
  },
  {
    slug: "nowshera-cantt",
    name: "Nowshera — Cantt Campus",
    region: "Nowshera",
    tagline: "Where The PEACE Group began in 2001",
    description:
      "The Cantt Campus serves Nowshera district, founding home of The PEACE Group, with the same disciplined academic model as every other campus.",
    programs: PROGRAMS,
    contact: {
      phone: ["0333-5664516", "0923-610840"],
      address: "Khushal Colony, Nowshera Cantt, KP",
      email: "peacecantt@gmail.com",
    },
    // The old site has no usable photo of the Cantt building, so this shows the GT Road one for now.
    photos: [{ src: "/campuses/nowshera-gt.jpg", alt: "A PEACE campus building in Nowshera" }],
  },
  {
    slug: "nowshera-gt",
    name: "Nowshera — GT Road Campus",
    region: "Nowshera",
    tagline: "PEACE's GT Road location in Nowshera",
    description:
      "The GT Road Campus extends PEACE's presence across Nowshera district, serving students from Hakim Abad and the surrounding area.",
    programs: PROGRAMS,
    contact: {
      phone: ["0342-4141777", "0923-635118"],
      address: "GT Road, Hakim Abad, Nowshera Cantt, KP",
      email: "thepeacecollegenr@gmail.com",
    },
    photos: [
      { src: "/campuses/nowshera-gt.jpg", alt: "The GT Road Campus building in Nowshera" },
    ],
  },
  {
    slug: "nowshera-kalan",
    name: "Nowshera — Kalan Campus",
    region: "Nowshera",
    tagline: "PEACE's Kalan location in Nowshera",
    description:
      "The Kalan Campus rounds out PEACE's three Nowshera locations, upholding the same academic standard across the founding district.",
    programs: PROGRAMS,
    contact: {
      phone: ["0317-1993797"],
      address: "Mardan Road, Kabul River, Nowshera, KP",
      email: "thepeacenrkalan@gmail.com",
    },
    photos: [
      { src: "/campuses/nowshera-kalan.jpg", alt: "The entrance of the Nowshera Kalan Campus" },
    ],
  },
  {
    slug: "charsadda",
    name: "Charsadda Campus",
    region: "Charsadda",
    tagline: "Serving Charsadda district",
    description:
      "PEACE Charsadda maintains the Group's academic standards across the district, from Montessori through Intermediate.",
    programs: PROGRAMS,
    contact: {
      phone: ["0343-9991313"],
      address: "Mardan Road, Charsadda, KP",
      email: "thepeacechd@gmail.com",
    },
    photos: [
      { src: "/campuses/charsadda.jpg", alt: "The boys' campus building in Charsadda" },
      { src: "/campuses/charsadda-2.jpg", alt: "The girls' campus building in Charsadda" },
    ],
  },
  {
    slug: "swabi",
    name: "Swabi Campus",
    region: "Swabi",
    tagline: "Expanding PEACE's reach into Swabi district",
    description:
      "PEACE Swabi delivers the Group's academic model to students across Swabi district, from Montessori through Intermediate.",
    programs: PROGRAMS,
    contact: {
      phone: ["0343-9991717", "0344-9444433"],
      address: "Ismail Abad, Jehangira Swabi Road, Swabi, KP",
      email: "peaceswabi@gmail.com",
    },
    photos: [
      { src: "/campuses/swabi.jpg", alt: "The glass-fronted Swabi Campus building" },
    ],
  },
  {
    slug: "swat",
    name: "Swat Campus",
    region: "Swat",
    tagline: "PEACE's campus in the Swat valley",
    description:
      "PEACE Swat brings the Group's educational philosophy to one of KP's most scenic districts, with a full Montessori-to-Intermediate offering.",
    programs: PROGRAMS,
    contact: {
      phone: ["0341-9330785", "0946-275777"],
      address: "Township Road, Kanju, Swat, KP",
      email: "thepeaceswat@gmail.com",
    },
    photos: [
      { src: "/campuses/swat.jpg", alt: "The Swat Campus building and courtyard" },
    ],
  },
];

export function getCampusBySlug(slug: string): Campus | undefined {
  return campuses.find((c) => c.slug === slug);
}
