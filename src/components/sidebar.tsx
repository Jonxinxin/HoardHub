"use client";

import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  Boxes,
  Code2,
  Film,
  FolderKanban,
  Github,
  GraduationCap,
  Home,
  Info,
  Palette,
  PackageOpen,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import type { CategoryInfo } from "@/types/software";

const navigation: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "首页", icon: Home },
  { href: "/software", label: "全部软件", icon: Boxes },
  { href: "/category", label: "分类", icon: FolderKanban },
  { href: "/about", label: "关于本站", icon: Info },
];

const categoryIcons = [Code2, Palette, Sparkles, Film, ShieldCheck, GraduationCap, AppWindow, Wrench];

export function Sidebar({ open, onClose, categories }: { open: boolean; onClose: () => void; categories: CategoryInfo[] }) {
  const pathname = usePathname();

  return (
    <>
      {open && <button className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-sm lg:hidden" onClick={onClose} aria-label="关闭菜单" />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col border-r bg-[var(--sidebar)] px-4 py-5 backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button className="cursor-pointer rounded-xl p-2 text-[var(--muted)] hover:bg-[var(--muted-bg)] lg:hidden" onClick={onClose} aria-label="关闭菜单">
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-8 space-y-1" aria-label="主导航">
          {navigation.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                    : "text-[var(--muted)] hover:bg-[var(--muted-bg)] hover:text-[var(--foreground)]",
                )}
              >
                <item.icon className="size-[18px]" strokeWidth={1.8} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {categories.length > 0 && (
          <div className="mt-7 min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-width:thin]">
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">快速分类</p>
            <div className="space-y-0.5">
              {categories.slice(0, 8).map((category, index) => {
                const Icon = categoryIcons[index % categoryIcons.length];
                const href = `/category/${category.slug}`;
                const active = pathname === href;
                return (
                  <Link key={category.slug} href={href} onClick={onClose} className={cn("flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors", active ? "bg-[var(--primary-soft)] font-semibold text-[var(--primary)]" : "text-[var(--muted)] hover:bg-[var(--muted-bg)] hover:text-[var(--foreground)]")}>
                    <Icon className="size-[17px]" strokeWidth={1.8} />
                    <span className="min-w-0 flex-1 truncate">{category.name}</span>
                    <span className="text-[10px] opacity-60">{category.count}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-5 space-y-3">
          <div className="rounded-2xl border bg-[var(--card)] p-4">
            <div className="mb-1 flex items-center gap-2 text-sm font-semibold">
              <PackageOpen className="size-4 text-amber-500" />
              一座持续生长的仓库
            </div>
            <p className="text-xs leading-5 text-[var(--muted)]">内容由 MDX 驱动，软件资料跟随 Git 长期维护。</p>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-2 text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            <Github className="size-4" />
            项目仓库
          </a>
          <p className="px-2 text-[10px] leading-5 text-[var(--muted)]">© {new Date().getFullYear()} 囤囤鼠的仓库</p>
        </div>
      </aside>
    </>
  );
}
