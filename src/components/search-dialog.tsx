"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Command, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { searchSoftware } from "@/lib/search";
import type { SoftwareSearchItem } from "@/types/software";

export function SearchDialog({ items, open, onOpenChange }: { items: SoftwareSearchItem[]; open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const results = useMemo(() => searchSoftware(items, query).slice(0, 8), [items, query]);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
      if (event.key === "Escape") onOpenChange(false);
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [onOpenChange, open]);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 50);
    else setQuery("");
  }, [open]);

  if (!open) return null;

  function navigate(slug: string) {
    onOpenChange(false);
    router.push(`/software/${slug}`);
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-950/45 px-4 pt-[10vh] backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="搜索软件">
      <button className="absolute inset-0 cursor-default" onClick={() => onOpenChange(false)} aria-label="关闭搜索" />
      <div className="glass-card relative z-10 w-full max-w-2xl overflow-hidden rounded-[1.5rem]">
        <div className="flex items-center gap-3 border-b px-5">
          <Search className="size-5 text-[var(--muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && results[0]) navigate(results[0].slug);
            }}
            className="h-16 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[var(--muted)]"
            placeholder="搜索名称、分类、标签或描述..."
            aria-label="搜索关键词"
          />
          <button className="cursor-pointer rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--muted-bg)]" onClick={() => onOpenChange(false)} aria-label="关闭搜索">
            <X className="size-4" />
          </button>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length ? (
            results.map((item) => (
              <button
                key={item.slug}
                onClick={() => navigate(item.slug)}
                className="group flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-[var(--muted-bg)]"
              >
                <span className="relative size-11 shrink-0 overflow-hidden rounded-xl border bg-white">
                  <Image src={item.icon} alt="" fill sizes="44px" className="object-contain p-1.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{item.name}</span>
                  <span className="mt-1 block truncate text-xs text-[var(--muted)]">{item.description}</span>
                </span>
                <span className="hidden gap-1.5 sm:flex">{item.category.slice(0, 1).map((category) => <Badge key={category}>{category}</Badge>)}</span>
                <ArrowRight className="size-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5" />
              </button>
            ))
          ) : (
            <div className="px-4 py-12 text-center text-sm text-[var(--muted)]">没有找到相关软件，换个关键词试试。</div>
          )}
        </div>
        <div className="flex items-center justify-between border-t px-5 py-3 text-[11px] text-[var(--muted)]">
          <span>按 Enter 打开第一个结果</span>
          <span className="flex items-center gap-1"><Command className="size-3" /> K 快速唤起</span>
        </div>
      </div>
    </div>
  );
}
