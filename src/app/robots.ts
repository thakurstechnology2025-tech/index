
import type { MetadataRoute } from "next";

const BASE_URL = "https://thakurstechnology.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin/",
        "/student/",
      ],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
