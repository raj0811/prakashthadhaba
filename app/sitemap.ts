import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/menu", "/gallery", "/contact", "/privacy"].map((path) => ({ url: siteUrl + path, priority: path === "/menu" || path === "" ? 1 : 0.5 }));
}
