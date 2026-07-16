import Link from "next/link";
import { Boxes, ChevronDown, Folder } from "lucide-react";
import type { CategoryInfo } from "@/types/software";

export function CategoryNav({ categories }: { categories: CategoryInfo[] }) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto rounded-2xl border bg-[var(--card)] p-1.5 shadow-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <Link href="/software" className="flex shrink-0 items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(99,102,241,0.22)] transition-colors hover:bg-[var(--primary-strong)]">
        <Boxes className="size-4" />全部软件
      </Link>
      {categories.map((category) => (
        <Link key={category.slug} href={`/category/${category.slug}`} className="flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm text-[var(--muted)] transition-colors hover:bg-[var(--muted-bg)] hover:text-[var(--primary)]">
          <Folder className="size-4" />{category.name}<span className="text-[10px] opacity-60">{category.count}</span>
        </Link>
      ))}
      <Link href="/category" className="ml-auto flex shrink-0 items-center gap-1 rounded-xl px-3 py-2.5 text-sm text-[var(--muted)] hover:bg-[var(--muted-bg)] hover:text-[var(--primary)]">更多<ChevronDown className="size-4" /></Link>
    </div>
  );
}
