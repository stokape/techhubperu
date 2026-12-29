import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site.config";
import { enterpriseServices } from "@/lib/empresas.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/empresas", ...enterpriseServices.map((s) => `/empresas/${s.slug}`), "/jobs"];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
