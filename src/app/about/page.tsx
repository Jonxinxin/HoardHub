import type { Metadata } from "next";
import { Boxes, Code2, Github, HeartHandshake, Info, PackageOpen, Rocket, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PageMotion } from "@/components/motion-wrapper";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "关于本站", description: "了解囤囤鼠的仓库、维护方式与技术栈。" };

const stack = ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Lucide Icons", "Framer Motion", "MDX", "Vercel"];

export default function AboutPage() {
  return (
    <PageMotion className="mx-auto max-w-5xl">
      <PageHeading icon={Info} eyebrow="About" title="关于这座仓库" description="它不是公共下载站，而是一份会陪伴很多年的私人软件知识库。" />
      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <section className="glass-card rounded-[1.75rem] p-7 sm:p-9">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]"><PackageOpen className="size-5" /></span>
          <h2 className="mt-5 text-2xl font-extrabold tracking-tight">为什么建立囤囤鼠的仓库？</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-[var(--muted)]">
            <p>软件会更新，链接会变化，某次顺利安装的经验也很容易被忘记。这个网站把零散的信息收进结构清晰的资料页，方便日后检索与回顾。</p>
            <p>所有内容都存放在 Git 管理的 MDX 文件中，没有数据库、用户系统或额外后台。新增、删除和修改软件，只需维护对应内容文件。</p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <Value icon={HeartHandshake} title="为自己服务" text="不追逐排名、评分或社交数据。" />
            <Value icon={ShieldCheck} title="长期可控" text="静态内容清晰、可迁移、可追溯。" />
            <Value icon={Rocket} title="轻量部署" text="提交 Git 后即可由 Vercel 构建发布。" />
          </div>
        </section>
        <div className="space-y-5">
          <section className="glass-card rounded-[1.75rem] p-6"><div className="flex items-center gap-2 font-bold"><Code2 className="size-4 text-[var(--primary)]" />技术栈</div><div className="mt-4 flex flex-wrap gap-2">{stack.map((item) => <span key={item} className="rounded-lg bg-[var(--muted-bg)] px-2.5 py-1.5 text-xs text-[var(--muted)]">{item}</span>)}</div></section>
          <section className="glass-card rounded-[1.75rem] p-6"><div className="flex items-center gap-2 font-bold"><Boxes className="size-4 text-[var(--primary)]" />维护说明</div><p className="mt-3 text-sm leading-7 text-[var(--muted)]">建立于 2026 年。内容随软件使用情况持续更新，页面结构则保持稳定。</p></section>
          <Button className="w-full" size="lg" asChild><a href="https://github.com" target="_blank" rel="noreferrer"><Github className="size-4" />查看 GitHub</a></Button>
        </div>
      </div>
    </PageMotion>
  );
}

function Value({ icon: Icon, title, text }: { icon: typeof HeartHandshake; title: string; text: string }) {
  return <div className="rounded-2xl border bg-[var(--card)] p-4"><Icon className="size-4 text-[var(--primary)]" /><h3 className="mt-3 text-sm font-bold">{title}</h3><p className="mt-1 text-xs leading-5 text-[var(--muted)]">{text}</p></div>;
}
