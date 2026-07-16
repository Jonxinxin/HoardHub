"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const themes = [
  { value: "light", label: "浅色", icon: Sun },
  { value: "dark", label: "深色", icon: Moon },
  { value: "system", label: "跟随系统", icon: Laptop },
];

export function ThemeToggle() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    function close(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const Icon = mounted && resolvedTheme === "dark" ? Moon : Sun;

  return (
    <div className="relative" ref={rootRef}>
      <Button
        variant="secondary"
        size="icon"
        aria-label="切换主题"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon className="size-[18px]" />
      </Button>
      {open && (
        <div className="glass-card absolute right-0 top-12 z-50 w-40 rounded-2xl p-1.5">
          {themes.map((item) => (
            <button
              key={item.value}
              className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-[var(--muted-bg)]"
              onClick={() => {
                setTheme(item.value);
                setOpen(false);
              }}
            >
              <item.icon className="size-4 text-[var(--muted)]" />
              <span className="flex-1">{item.label}</span>
              {mounted && theme === item.value && <Check className="size-4 text-[var(--primary)]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
