import type { MetadataRoute } from "next";
import { pages } from "@/lib/ai";
import { brandPath, brands } from "@/lib/brands";
import { guidePath, guides } from "@/lib/guides";
import { servicePath, services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(pages).map((page) => ({
      url: `${site.url}${page.path === "/" ? "/" : page.path}`,
      changeFrequency: "monthly" as const,
      priority: page.path === "/" ? 1 : 0.8
    })),
    ...services.map((service) => ({
      url: `${site.url}${servicePath(service)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7
    })),
    ...brands.map((brand) => ({
      url: `${site.url}${brandPath(brand)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6
    })),
    ...guides.map((guide) => ({
      url: `${site.url}${guidePath(guide)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6
    }))
  ];
}
