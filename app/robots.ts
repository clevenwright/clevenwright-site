import type { MetadataRoute } from "next";

// Search engines and AI readers are welcome. Private pages say noindex on the page itself; do not
// block or name them here, because a blocked page cannot be read and its noindex would never be seen.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://www.clevenwright.com/sitemap.xml" };
}
