import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/config/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return mainNav.map((item) => ({
    url: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
    lastModified,
    changeFrequency: item.href === "/jobs" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
