import type { MetadataRoute } from "next";
import { NAV, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ href: "/" }, ...NAV].map((p) => ({
    url: `${SITE.url}${p.href === "/" ? "" : p.href}`,
    changeFrequency: "monthly",
    priority: p.href === "/" ? 1 : 0.8,
  }));
}
