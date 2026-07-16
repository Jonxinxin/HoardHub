import type { Metadata } from "next";
import { Boxes } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PageMotion } from "@/components/motion-wrapper";
import { SoftwareGrid } from "@/components/software-grid";
import { getAllSoftware } from "@/lib/mdx-loader";

export const metadata: Metadata = { title: "全部软件", description: "浏览囤囤鼠仓库里收藏的全部软件。" };

export default function SoftwarePage() {
  const software = getAllSoftware();
  return <PageMotion><PageHeading icon={Boxes} eyebrow="Software Library" title="全部软件" description="仓库中的每件软件都由独立 MDX 文件维护，集中展示软件信息、链接和使用笔记。" count={software.length} /><SoftwareGrid software={software} /></PageMotion>;
}
