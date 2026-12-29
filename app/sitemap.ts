import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://quote-generatorwebapp.vercel.app/" }];
}
