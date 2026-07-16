import { PackageSearch } from "lucide-react";
import { SoftwareCard } from "@/components/software-card";
import type { Software } from "@/types/software";

export function SoftwareGrid({ software, emptyText = "仓库里暂时还没有符合条件的软件。" }: { software: Software[]; emptyText?: string }) {
  if (!software.length) {
    return (
      <div className="rounded-[1.5rem] border border-dashed p-12 text-center text-[var(--muted)]">
        <PackageSearch className="mx-auto mb-3 size-8" />
        <p className="text-sm">{emptyText}</p>
      </div>
    );
  }
  return <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{software.map((item) => <SoftwareCard key={item.slug} software={item} />)}</div>;
}
