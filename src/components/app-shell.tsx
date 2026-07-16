"use client";

import { useCallback, useState, type ReactNode } from "react";
import { Github, Menu, Search } from "lucide-react";
import { SearchDialog } from "@/components/search-dialog";
import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import type { CategoryInfo, SoftwareSearchItem } from "@/types/software";

export function AppShell({ children, searchItems, categories }: { children: ReactNode; searchItems: SoftwareSearchItem[]; categories: CategoryInfo[] }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const handleSearchOpen = useCallback((value: boolean) => setSearchOpen(value), []);

  return (
    <div className="min-h-screen">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} categories={categories} />
      <div className="lg:pl-[258px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b bg-[color-mix(in_srgb,var(--background)_86%,transparent)] px-4 backdrop-blur-2xl sm:px-6 lg:px-8">
          <Button variant="secondary" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="打开菜单">
            <Menu className="size-[18px]" />
          </Button>
          <button
            onClick={() => setSearchOpen(true)}
            className="ml-auto flex h-10 w-full max-w-[380px] cursor-pointer items-center gap-2 rounded-xl border bg-[var(--card-solid)] px-3 text-sm text-[var(--muted)] shadow-sm transition-[border-color,box-shadow] hover:border-[var(--primary)] hover:shadow-md sm:px-4"
          >
            <Search className="size-4" />
            <span className="truncate">搜索你想要的软件...</span>
            <kbd className="ml-auto hidden rounded-md border bg-[var(--muted-bg)] px-1.5 py-0.5 text-[10px] sm:inline">Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <Button variant="secondary" size="icon" asChild>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="打开 GitHub">
              <Github className="size-[18px]" />
            </a>
          </Button>
        </header>
        <main className="mx-auto w-full max-w-[1600px] px-4 py-5 sm:px-6 lg:px-7 lg:py-6">{children}</main>
      </div>
      <SearchDialog items={searchItems} open={searchOpen} onOpenChange={handleSearchOpen} />
    </div>
  );
}
