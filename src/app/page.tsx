import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CategoryNav } from "@/components/category-nav";
import { HeroBanner } from "@/components/hero-banner";
import { PageMotion } from "@/components/motion-wrapper";
import { SoftwareGrid } from "@/components/software-grid";
import { Button } from "@/components/ui/button";
import { getAllSoftware, getCategories } from "@/lib/mdx-loader";

export default function HomePage() {
  const allSoftware = getAllSoftware();
  const categories = getCategories();
  const featured = allSoftware.filter((item) => item.featured);
  const displaySoftware = (featured.length ? featured : allSoftware).slice(0, 8);

  return (
    <PageMotion className="space-y-7">
      <HeroBanner softwareCount={allSoftware.length} categoryCount={categories.length} />
      <CategoryNav categories={categories} />
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]"><Sparkles className="size-3.5" />精选收藏</div>
            <h2 className="text-2xl font-extrabold tracking-tight">值得打开的软件</h2>
            <p className="mt-1.5 text-sm text-[var(--muted)]">从长期收藏中挑选出的实用工具。</p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:inline-flex"><Link href="/software">查看全部<ArrowRight className="size-4" /></Link></Button>
        </div>
        <SoftwareGrid software={displaySoftware} />
        <div className="mt-5 flex justify-center sm:hidden"><Button variant="secondary" asChild><Link href="/software">查看全部软件<ArrowRight className="size-4" /></Link></Button></div>
      </section>
    </PageMotion>
  );
}
