import type { LucideIcon } from "lucide-react";

export function PageHeading({ icon: Icon, eyebrow, title, description, count }: { icon: LucideIcon; eyebrow?: string; title: string; description: string; count?: number }) {
  return (
    <div className="mb-7 flex items-start gap-4">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]"><Icon className="size-5" /></div>
      <div>
        {eyebrow && <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">{eyebrow}</p>}
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
          {typeof count === "number" && <span className="rounded-full bg-[var(--muted-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--muted)]">{count}</span>}
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">{description}</p>
      </div>
    </div>
  );
}
