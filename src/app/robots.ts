import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

// Served at /robots.txt
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
