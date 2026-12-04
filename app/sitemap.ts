import type { MetadataRoute } from "next";

const SITE = process.env.SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacidad", "/terminos"].map((path) => ({
    url: `${SITE}${path}`,
    lastModified: new Date(),
  }));
}
