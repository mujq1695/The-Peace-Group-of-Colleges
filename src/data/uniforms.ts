import type { Uniform } from "@/lib/types";

// From the school's uniform posters and page (thepeace.edu.pk/uniform.html). Photos are the poster
// models, cut out onto the site's background colour.
export const uniforms: Uniform[] = [
  {
    level: "Montessori",
    group: "Boys",
    seasons: [
      {
        season: "Summer",
        photo: "/uniforms/montessori-boys-summer.jpg",
        items: [
          "White half-sleeve shirt, checked collar, school badge on pocket",
          "Checked shorts",
          "White socks",
          "Black laced shoes",
        ],
      },
      {
        season: "Winter",
        photo: "/uniforms/montessori-boys-winter.jpg",
        items: [
          "White full-sleeve shirt, checked collar, school badge on pocket",
          "Navy blue pants with blue school belt",
          "Black socks, black laced shoes",
          "Red cap, red sleeveless V-neck pullover",
          "Red jacket (provided by the campus)",
        ],
      },
    ],
  },
  {
    level: "Montessori",
    group: "Girls",
    seasons: [
      {
        season: "Summer",
        photo: "/uniforms/montessori-girls-summer.jpg",
        items: [
          "White shirt with baby collar",
          "Red checked skirt",
          "White leggings with socks",
          "Black shoes",
        ],
      },
      {
        season: "Winter",
        photo: "/uniforms/montessori-girls-winter.jpg",
        items: ["Same as summer, with:", "Red sleeveless V-neck pullover", "Red jacket"],
      },
    ],
  },
  {
    level: "Classes 1st–10th",
    group: "Boys",
    seasons: [
      {
        season: "Summer",
        photo: "/uniforms/school-boys-summer.jpg",
        items: [
          "White half-sleeve shirt with school badge on pocket",
          "Gray pants with blue school belt",
          "Black socks, black Oxford laced shoes",
        ],
      },
      {
        season: "Winter",
        photo: "/uniforms/school-boys-winter.jpg",
        items: [
          "White full-sleeve shirt with school badge on pocket",
          "Gray pants with blue school belt, school tie, blue cap",
          "Black socks, black Oxford laced shoes",
          "Red sleeveless V-neck pullover",
          "Navy blue blazer with school badge (provided by the campus)",
        ],
      },
    ],
  },
  {
    level: "Classes 1st–10th",
    group: "Girls",
    seasons: [
      {
        season: "Summer",
        photo: "/uniforms/school-girls-summer.jpg",
        items: [
          "Navy blue tunic with school badge on pocket",
          "White shirt, white shalwar",
          "White sash: 3 inches wide up to Class 3, 5 inches from Class 4",
          "Maroon and gray striped tie",
          "Black socks, black shoes",
          "White chiffon dupatta from Class 4 (Nowshera, Charsadda and Mardan)",
        ],
      },
      {
        season: "Winter",
        photo: "/uniforms/school-girls-winter.jpg",
        items: [
          "Same as summer, with:",
          "Red sleeveless V-neck pullover",
          "Navy blue blazer with school badge on pocket",
          "White socks",
        ],
      },
    ],
  },
  {
    level: "College (1st & 2nd Year)",
    group: "Boys",
    seasons: [
      {
        season: "Summer",
        photo: "/uniforms/college-boys-summer.jpg",
        items: [
          "White half-sleeve shirt with college badge on pocket",
          "Blue pants with blue college belt",
          "Black socks, black Oxford laced shoes",
        ],
      },
      {
        season: "Winter",
        photo: "/uniforms/college-boys-winter.jpg",
        items: [
          "White full-sleeve shirt with college badge on pocket",
          "Blue pants with black college belt, college tie, blue cap",
          "Black socks, black Oxford laced shoes",
          "Red sleeveless V-neck pullover",
          "Gray double-press coat (provided by the college)",
        ],
      },
    ],
  },
  {
    level: "College (1st & 2nd Year)",
    group: "Girls",
    seasons: [
      {
        season: "Summer",
        photo: "/uniforms/college-girls-summer.jpg",
        items: [
          "White shalwar kameez with badge on pocket",
          "1st Year: yellow collar and cuffs, yellow chiffon dupatta",
          "2nd Year: pink collar and cuffs, shocking pink chiffon dupatta",
          "White socks, black shoes",
        ],
      },
      {
        season: "Winter",
        photo: "/uniforms/college-girls-winter.jpg",
        items: [
          "Same as summer, with:",
          "Maroon sleeveless V-neck pullover",
          "Maroon single-press coat (provided by the college)",
        ],
      },
    ],
  },
];
