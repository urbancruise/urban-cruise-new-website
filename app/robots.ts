import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_INDEXING_ENABLED } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!SITE_INDEXING_ENABLED) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/api/",
        "/internal/",
        "/private/",
        "/tools/",
        "/dev/",
        "/development/",
        "/test/",
        "/tests/",
        "/*?",
      ],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
