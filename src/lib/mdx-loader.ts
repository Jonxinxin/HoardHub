import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { pinyin } from "pinyin-pro";
import { cache } from "react";
import { z } from "zod";
import type { CategoryInfo, Software, SoftwareFrontmatter } from "@/types/software";

const contentDirectory = path.join(process.cwd(), "src/content/software");

const stringList = z.preprocess(
  (value) => (typeof value === "string" ? [value] : value),
  z.array(z.string()).default([]),
);

const softwareSchema = z.object({
  id: z.coerce.string(),
  slug: z.string().min(1),
  name: z.string().min(1),
  icon: z.string().min(1),
  cover: z.string().optional(),
  category: stringList,
  tags: stringList,
  version: z.coerce.string(),
  platform: stringList,
  language: stringList.optional(),
  license: z.string().optional(),
  developer: z.string().optional(),
  officialWebsite: z.string().url().optional(),
  downloadUrl: z.string().url().optional(),
  mirrorDownload: z.string().url().optional(),
  size: z.coerce.string().optional(),
  publishDate: z.coerce.string().optional(),
  updateDate: z.coerce.string(),
  featured: z.boolean().default(false),
  description: z.string().min(1),
  screenshots: stringList.optional(),
  installGuide: z.string().optional(),
  myNote: z.string().optional(),
});

function readSoftwareFile(fileName: string): Software {
  const fullPath = path.join(contentDirectory, fileName);
  const source = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(source);
  const parsed = softwareSchema.parse(data) as SoftwareFrontmatter;
  return { ...parsed, content };
}

export const getAllSoftware = cache((): Software[] => {
  if (!fs.existsSync(contentDirectory)) return [];
  return fs
    .readdirSync(contentDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map(readSoftwareFile)
    .sort((a, b) => new Date(b.updateDate).getTime() - new Date(a.updateDate).getTime());
});

export const getSoftwareBySlug = cache((slug: string) =>
  getAllSoftware().find((software) => software.slug === slug),
);

export function categoryToSlug(category: string) {
  const latin = pinyin(category, { toneType: "none", type: "array" }).join("-");
  return latin
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const getCategories = cache((): CategoryInfo[] => {
  const counts = new Map<string, number>();
  getAllSoftware().forEach((software) => {
    software.category.forEach((category) => counts.set(category, (counts.get(category) ?? 0) + 1));
  });
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, slug: categoryToSlug(name) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"));
});

export function getSoftwareByCategory(slug: string) {
  const category = getCategories().find((item) => item.slug === slug);
  if (!category) return { category: undefined, software: [] };
  return {
    category,
    software: getAllSoftware().filter((item) => item.category.includes(category.name)),
  };
}
