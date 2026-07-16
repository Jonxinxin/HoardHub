import type { MetadataRoute } from "next";
import { getAllSoftware, getCategories } from "@/lib/mdx-loader";

const baseUrl = "https://hamster-warehouse.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/software", "/category", "/about"].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.8 }));
  const softwarePages = getAllSoftware().map((item) => ({ url: `${baseUrl}/software/${item.slug}`, lastModified: new Date(item.updateDate), changeFrequency: "monthly" as const, priority: 0.7 }));
  const categoryPages = getCategories().map((item) => ({ url: `${baseUrl}/category/${item.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.6 }));
  return [...staticPages, ...softwarePages, ...categoryPages];
}
