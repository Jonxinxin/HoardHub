"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageIcon, X } from "lucide-react";

export function SoftwareGallery({ screenshots, name }: { screenshots: string[]; name: string }) {
  const [active, setActive] = useState<number | null>(null);
  if (!screenshots.length) return null;

  function move(direction: number) {
    setActive((current) => current === null ? 0 : (current + direction + screenshots.length) % screenshots.length);
  }

  return (
    <section className="mt-10">
      <h2 className="mb-4 flex items-center gap-2 text-xl font-bold"><ImageIcon className="size-5 text-[var(--primary)]" />软件截图</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {screenshots.map((screenshot, index) => (
          <button key={screenshot} onClick={() => setActive(index)} className="group relative aspect-[16/9] cursor-zoom-in overflow-hidden rounded-2xl border bg-[var(--muted-bg)]">
            <Image src={screenshot} alt={`${name} 截图 ${index + 1}`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/88 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label={`${name} 截图预览`}>
          <button className="absolute inset-0 cursor-zoom-out" onClick={() => setActive(null)} aria-label="关闭截图" />
          <button className="absolute right-5 top-5 z-10 cursor-pointer rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={() => setActive(null)} aria-label="关闭"><X className="size-5" /></button>
          {screenshots.length > 1 && <button className="absolute left-4 z-10 cursor-pointer rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={() => move(-1)} aria-label="上一张"><ChevronLeft className="size-6" /></button>}
          <div className="relative z-0 aspect-[16/9] w-full max-w-6xl overflow-hidden rounded-2xl"><Image src={screenshots[active]} alt={`${name} 截图 ${active + 1}`} fill sizes="95vw" className="object-contain" /></div>
          {screenshots.length > 1 && <button className="absolute right-4 z-10 cursor-pointer rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={() => move(1)} aria-label="下一张"><ChevronRight className="size-6" /></button>}
        </div>
      )}
    </section>
  );
}
