
import type { MetadataRoute } from "next";

const BASE_URL = "https://thakurstechnology.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/process",
    "/contact",
    "/insights",
    "/team",
    "/testimonials",
    "/get-a-quote",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
