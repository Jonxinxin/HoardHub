import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5 rounded-2xl px-1", className)} aria-label="囤囤鼠的仓库首页">
      <Image src="/brand/hamster-logo.png" alt="囤囤鼠仓鼠 Logo" width={52} height={62} priority className="h-[54px] w-[46px] object-contain" />
      {!compact && (
        <span className="min-w-0">
          <span className="block truncate text-[17px] font-black tracking-[-0.03em]">囤囤鼠的仓库</span>
          <span className="mt-1 block text-[11px] tracking-[0.12em] text-[var(--muted)]">分享 · 收藏 · 探索</span>
        </span>
      )}
    </Link>
  );
}
