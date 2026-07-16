import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { getAllSoftware, getCategories } from "@/lib/mdx-loader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hamster-warehouse.vercel.app"),
  title: { default: "囤囤鼠的仓库", template: "%s · 囤囤鼠的仓库" },
  description: "一个由 MDX 驱动的私人软件收藏仓库，记录软件信息、下载地址、安装说明与真实使用体验。",
  keywords: ["软件收藏", "软件工具", "MDX", "个人知识库", "Hamster Warehouse"],
  openGraph: {
    title: "囤囤鼠的仓库",
    description: "分享 · 收藏 · 探索，打造属于自己的数字软件仓库。",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/brand/warehouse-og.png", width: 1200, height: 478, alt: "囤囤鼠的仓库" }],
  },
  twitter: { card: "summary_large_image", title: "囤囤鼠的仓库", description: "分享 · 收藏 · 探索" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const searchItems = getAllSoftware().map(({ slug, name, icon, description, category, tags, platform, version }) => ({
    slug, name, icon, description, category, tags, platform, version,
  }));
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AppShell searchItems={searchItems} categories={getCategories()}>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
