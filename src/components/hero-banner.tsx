"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BookOpen, Boxes, MousePointer2, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FloatingImage } from "@/components/motion-wrapper";

const slides = [
  {
    eyebrow: "欢迎来到",
    title: "囤囤鼠的仓库",
    description: "这里保存我长期收藏的软件工具，记录下载地址、使用体验和安装笔记。",
    icon: Sparkles,
  },
  {
    eyebrow: "内容驱动",
    title: "一座会成长的数字仓库",
    description: "新增一份 MDX，就能让新的软件资料自然出现在搜索和分类中。",
    icon: BookOpen,
  },
  {
    eyebrow: "轻松探索",
    title: "随时找到顺手的工具",
    description: "从开发、设计到效率工具，用名称、分类或标签快速定位每一件收藏。",
    icon: MousePointer2,
  },
];

export function HeroBanner({ softwareCount, categoryCount }: { softwareCount: number; categoryCount: number }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const slide = slides[active];

  return (
    <section className="relative min-h-[370px] overflow-hidden rounded-[1.5rem] border bg-gradient-to-br from-[#f1efff] via-[#f8f9ff] to-[#e9f3ff] shadow-[0_24px_70px_rgba(91,96,170,0.12)] dark:from-[#181936] dark:via-[#151a30] dark:to-[#12243b]">
      <div className="absolute -left-16 -top-20 size-72 rounded-full bg-white/55 blur-3xl dark:bg-indigo-400/5" />
      <div className="relative z-10 grid min-h-[370px] lg:grid-cols-[1.02fr_0.98fr]">
        <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-11">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/65 px-3.5 py-2 text-xs font-medium text-slate-600 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <slide.icon className="size-4 text-indigo-500" />
                {slide.eyebrow}
              </div>
              <h1 className="text-balance text-4xl font-black tracking-[-0.07em] text-slate-900 sm:text-5xl lg:text-[3.25rem] dark:text-white">{slide.title}</h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">{slide.description}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-7 grid max-w-[560px] grid-cols-3 gap-2.5 sm:gap-3">
            <Stat icon={Boxes} value={String(softwareCount)} label="软件收藏" />
            <Stat icon={Sparkles} value={String(categoryCount)} label="动态分类" />
            <Stat icon={BookOpen} value="MDX" label="内容驱动" />
          </div>
        </div>

        <div className="relative hidden min-h-[370px] lg:block">
          <div className="absolute inset-y-0 right-0 w-[112%] overflow-hidden">
            <FloatingImage>
              <Image src="/brand/warehouse-banner.png" alt="仓鼠在数字仓库整理软件盒子" fill priority sizes="(max-width: 1024px) 0px, 48vw" className="scale-[1.08] object-cover object-center" />
            </FloatingImage>
          </div>
          <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#f8f9ff] to-transparent dark:from-[#151a30]" />
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 lg:left-auto lg:right-8 lg:translate-x-0">
        {slides.map((item, index) => (
          <button
            key={item.title}
            onClick={() => setActive(index)}
            className={`h-2 cursor-pointer rounded-full transition-all ${active === index ? "w-6 bg-indigo-500" : "w-2 bg-slate-300/80 hover:bg-slate-400 dark:bg-slate-600"}`}
            aria-label={`查看第 ${index + 1} 张轮播图`}
          />
        ))}
      </div>
    </section>
  );
}

function Stat({ icon: Icon, value, label }: { icon: typeof Boxes; value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/65 bg-white/62 px-3 py-3.5 text-center backdrop-blur-md dark:border-white/10 dark:bg-white/5">
      <Icon className="mx-auto mb-1.5 size-4 text-indigo-500" />
      <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-300">{value}</div>
      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  );
}
