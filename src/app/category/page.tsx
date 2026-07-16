import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FolderKanban, Layers3 } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PageMotion } from "@/components/motion-wrapper";
import { getCategories } from "@/lib/mdx-loader";

export const metadata: Metadata = { title: "软件分类", description: "按用途浏览软件收藏。" };

export default function CategoryPage() {
  const categories = getCategories();
  return (
    <PageMotion>
      <PageHeading icon={FolderKanban} eyebrow="Categories" title="软件分类" description="分类直接来自 MDX 内容。增加新分类时无需修改页面代码。" count={categories.length} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category, index) => (
          <Link key={category.slug} href={`/category/${category.slug}`} className="glass-card group flex cursor-pointer items-center gap-4 rounded-[1.4rem] p-5 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-indigo-400/35">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]"><Layers3 className="size-5" /></span>
            <span className="min-w-0 flex-1"><span className="block font-bold">{category.name}</span><span className="mt-1 block text-xs text-[var(--muted)]">{category.count} 个软件 · 分类 {String(index + 1).padStart(2, "0")}</span></span>
            <ArrowRight className="size-4 text-[var(--muted)] transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </PageMotion>
  );
}
