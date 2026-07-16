"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Monitor } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { Software } from "@/types/software";

export function SoftwareCard({ software }: { software: Software }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article whileHover={reduceMotion ? undefined : { y: -5 }} transition={{ duration: 0.22 }} className="h-full">
      <Link
        href={`/software/${software.slug}`}
        className="glass-card group flex h-full cursor-pointer flex-col rounded-[1.25rem] p-5 transition-[border-color,box-shadow] duration-200 hover:border-indigo-400/35 hover:shadow-[0_22px_60px_rgba(60,74,130,0.14)]"
      >
        <div className="flex items-start gap-3.5">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-[14px] border bg-white shadow-sm">
            <Image src={software.icon} alt={`${software.name} Logo`} fill sizes="52px" className="object-contain p-1.5" />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 className="truncate font-bold tracking-tight">{software.name}</h2>
            <span className="mt-1 inline-block rounded-lg bg-[var(--primary-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--primary)]">v{software.version}</span>
          </div>
          <ArrowUpRight className="size-4 shrink-0 text-[var(--muted)] opacity-0 transition-opacity group-hover:opacity-100" />
        </div>

        <p className="mt-4 line-clamp-2 min-h-[3rem] text-sm leading-6 text-[var(--muted)]">{software.description}</p>
        <div className="mt-4 mb-4 flex flex-wrap gap-1.5">
          {software.category.slice(0, 1).map((item) => <Badge key={item}>{item}</Badge>)}
          {software.tags.slice(0, 2).map((item) => <Badge key={item} className="bg-[var(--muted-bg)] text-[var(--muted)]">{item}</Badge>)}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4 text-[11px] text-[var(--muted)]">
          <span className="flex items-center gap-1.5"><CalendarDays className="size-3.5" />{formatDate(software.updateDate)}</span>
          <span className="flex max-w-[45%] items-center gap-1.5 truncate"><Monitor className="size-3.5 shrink-0" />{software.platform.slice(0, 2).join(" / ")}</span>
        </div>
      </Link>
    </motion.article>
  );
}
