import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { ArrowLeft, CalendarDays, Download, ExternalLink, FileArchive, Globe2, Languages, Monitor, Tag, UserRound } from "lucide-react";
import { PageMotion } from "@/components/motion-wrapper";
import { SoftwareGallery } from "@/components/software-gallery";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { getAllSoftware, getSoftwareBySlug } from "@/lib/mdx-loader";

export function generateStaticParams() { return getAllSoftware().map((software) => ({ slug: software.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const software = getSoftwareBySlug(slug);
  if (!software) return {};
  return {
    title: software.name,
    description: software.description,
    openGraph: { title: software.name, description: software.description, images: software.cover ? [software.cover] : [software.icon] },
  };
}

export default async function SoftwareDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const software = getSoftwareBySlug(slug);
  if (!software) notFound();
  const { content } = await compileMDX({ source: software.content });

  return (
    <PageMotion className="mx-auto max-w-6xl">
      <Link href="/software" className="mb-5 inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm text-[var(--muted)] transition-colors hover:bg-[var(--muted-bg)] hover:text-[var(--foreground)]"><ArrowLeft className="size-4" />返回软件仓库</Link>
      <section className="glass-card relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
        <div className="absolute right-0 top-0 size-72 rounded-full bg-indigo-400/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="relative size-24 shrink-0 overflow-hidden rounded-[1.5rem] border bg-white shadow-lg sm:size-28"><Image src={software.icon} alt={`${software.name} Logo`} fill priority sizes="112px" className="object-contain p-3" /></div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {software.category.map((category) => <Badge key={category}>{category}</Badge>)}
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">{software.name}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">{software.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {software.officialWebsite && <Button asChild><a href={software.officialWebsite} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />官方网站</a></Button>}
              {software.downloadUrl && <Button variant="secondary" asChild><a href={software.downloadUrl} target="_blank" rel="noreferrer"><Download className="size-4" />下载安装</a></Button>}
              {software.mirrorDownload && <Button variant="outline" asChild><a href={software.mirrorDownload} target="_blank" rel="noreferrer"><FileArchive className="size-4" />备用下载</a></Button>}
            </div>
          </div>
        </div>
      </section>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Info icon={Tag} label="当前版本" value={software.version} />
        <Info icon={Monitor} label="支持系统" value={software.platform.join(" / ")} />
        <Info icon={CalendarDays} label="最近维护" value={formatDate(software.updateDate)} />
        <Info icon={UserRound} label="开发者" value={software.developer ?? "未记录"} />
        {software.language?.length ? <Info icon={Languages} label="软件语言" value={software.language.join(" / ")} /> : null}
        {software.license ? <Info icon={Globe2} label="授权方式" value={software.license} /> : null}
        {software.size ? <Info icon={FileArchive} label="安装包大小" value={software.size} /> : null}
      </div>

      <article className="glass-card mt-5 rounded-[1.75rem] p-6 sm:p-9">
        <div className="mb-7 flex flex-wrap gap-2">{software.tags.map((tag) => <Badge key={tag} className="bg-[var(--muted-bg)] text-[var(--muted)]">#{tag}</Badge>)}</div>
        <div className="prose-warehouse">{content}</div>
        <SoftwareGallery screenshots={software.screenshots ?? []} name={software.name} />
        {(software.installGuide || software.myNote) && (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {software.installGuide && <Note title="安装提示" content={software.installGuide} />}
            {software.myNote && <Note title="我的备注" content={software.myNote} />}
          </div>
        )}
      </article>
    </PageMotion>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof Tag; label: string; value: string }) {
  return <div className="glass-card flex items-center gap-3 rounded-2xl p-4"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]"><Icon className="size-4" /></span><span className="min-w-0"><span className="block text-[11px] text-[var(--muted)]">{label}</span><span className="mt-0.5 block truncate text-sm font-semibold">{value}</span></span></div>;
}

function Note({ title, content }: { title: string; content: string }) {
  return <div className="rounded-2xl border bg-[var(--muted-bg)] p-5"><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm leading-7 text-[var(--muted)]">{content}</p></div>;
}
