import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Folder } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PageMotion } from "@/components/motion-wrapper";
import { SoftwareGrid } from "@/components/software-grid";
import { getCategories, getSoftwareByCategory } from "@/lib/mdx-loader";

export function generateStaticParams() { return getCategories().map((category) => ({ slug: category.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { category } = getSoftwareByCategory(slug);
  return category ? { title: category.name, description: `浏览 ${category.name} 分类下的软件收藏。` } : {};
}

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { category, software } = getSoftwareByCategory(slug);
  if (!category) notFound();
  return <PageMotion><PageHeading icon={Folder} eyebrow="Category" title={category.name} description={`这里汇总了归入“${category.name}”的软件资料。`} count={software.length} /><SoftwareGrid software={software} /></PageMotion>;
}
