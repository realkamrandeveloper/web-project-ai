import type { MetadataRoute } from "next";

const routes = ["", "latest", "about", "team", "contact", "category/politics", "category/tech", "category/sports", "category/world"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://rozanama.news/${route}`,
    lastModified: new Date(),
    changeFrequency: route ? "daily" : "hourly",
    priority: route ? 0.8 : 1,
  }));
}