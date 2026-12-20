import type { MetadataRoute } from "next";
import { campuses } from "@/data/campuses";
import { news } from "@/data/news";
import { SITE_URL } from "@/lib/site";

const STATIC_ROUTES = [
  "",
  "/about",
  "/academics",
  "/admissions",
  "/apply",
  "/track",
  "/admissions/fee-structure",
  "/student-affairs",
  "/campuses",
  "/gallery",
  "/achievements",
  "/news",
  "/faq",
  "/alumni",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const campusEntries: MetadataRoute.Sitemap = campuses.map((campus) => ({
    url: `${SITE_URL}/campuses/${campus.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const newsEntries: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${SITE_URL}/news/${item.slug}`,
    lastModified: item.date,
    changeFrequency: "yearly",
    priority: 0.4,
  }));

  return [...staticEntries, ...campusEntries, ...newsEntries];
}
