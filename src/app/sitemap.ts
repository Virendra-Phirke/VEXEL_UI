import type { MetadataRoute } from "next";
import { CORE_COMPONENT_META, EXTENDED_COMPONENT_META } from "@/library/catalog-meta";

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ?? "https://vexel.ui";

const STATIC_ROUTES = [
  "",
  "/components",
  "/studio",
  "/presets",
  "/docs",
  "/about",
  "/changelog",
  "/privacy",
  "/terms",
  "/cookies",
  "/license",
  "/security",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "" || route === "/components" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/components" ? 0.9 : 0.6,
  }));

  const componentEntries: MetadataRoute.Sitemap = [
    ...CORE_COMPONENT_META,
    ...EXTENDED_COMPONENT_META,
  ].map((item) => ({
    url: `${BASE_URL}/components/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...componentEntries];
}
