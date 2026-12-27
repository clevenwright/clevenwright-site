import type { MetadataRoute } from "next";

// The one public page. /for/<name> pages are private links (noindex) and must never be listed here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.clevenwright.com/" }];
}
