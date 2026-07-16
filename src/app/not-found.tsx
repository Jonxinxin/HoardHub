import Link from "next/link";
import { Home, PackageX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <div className="glass-card mx-auto mt-[12vh] max-w-lg rounded-[1.75rem] p-10 text-center"><PackageX className="mx-auto size-10 text-[var(--primary)]" /><h1 className="mt-5 text-2xl font-extrabold">这只软件盒子不在货架上</h1><p className="mt-3 text-sm leading-6 text-[var(--muted)]">页面可能已被移动、重命名或从仓库中撤下。</p><Button asChild className="mt-6"><Link href="/"><Home className="size-4" />返回首页</Link></Button></div>;
}
