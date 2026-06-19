import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";

/** robots.txt — index the marketing/legal pages, keep the funnel/admin private. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/quiz", "/thank-you", "/admin", "/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
