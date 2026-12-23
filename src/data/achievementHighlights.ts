import { achievements } from "@/data/achievements";
import { coCurricularAchievements } from "@/data/coCurricular";
import type { AchievementHighlight } from "@/lib/types";

// Every figure is counted from the achievements data, so it stays true as entries are added.
const boardsWithFirst = new Set(
  achievements.filter((item) => item.title.startsWith("1st")).map((item) => item.board),
);
const international = coCurricularAchievements.filter((item) => item.level === "International");
const sportsTitles = coCurricularAchievements.filter(
  (item) => item.category === "Sports" && (item.level === "National" || item.level === "District"),
);
const examYears = [...new Set(achievements.map((item) => item.exam.match(/\d{4}/)?.[0]).filter(Boolean))];

export const achievementHighlights: AchievementHighlight[] = [
  {
    icon: "trophy",
    value: String(achievements.length),
    label: "Board Position Holders",
    detail: `In ${examYears.join(" and ")} board examinations`,
    href: "/achievements#academic",
  },
  {
    icon: "crown",
    value: String(boardsWithFirst.size),
    label: "Boards with a 1st Position",
    detail: [...boardsWithFirst].map((board) => board.replace(" Board", "")).join(", "),
    href: "/achievements#academic",
  },
  {
    icon: "globe",
    value: String(international.length),
    label: "International Contests",
    detail: "Olympiad and contest teams in the USA",
    href: "/achievements#beyond",
  },
  {
    icon: "medal",
    value: String(sportsTitles.length),
    label: "Sports Titles & Medals",
    detail: "National medallists and district champions",
    href: "/achievements#beyond",
  },
];
