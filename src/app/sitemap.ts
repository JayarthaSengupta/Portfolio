import type { MetadataRoute } from "next";
import { footerNav, projects, siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...footerNav.map((n) => n.href), ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
