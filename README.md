# HoardHub

一个由 MDX 驱动的个人软件资料仓库，用于集中记录软件信息、下载地址、安装提示和真实使用体验。

## 功能

- 按分类浏览软件资料
- 支持名称、分类、标签和描述搜索
- 独立的软件详情页与截图展示
- MDX 内容管理
- 响应式布局、深色模式和动效降级

## 技术栈

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- next-mdx-remote
- Framer Motion

## 本地运行

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。

## 内容维护

软件资料位于 `src/content/software`。新增 MDX 文件并补充对应的图标、截图资源后，软件会自动出现在搜索、分类和软件列表中。

## 检查与构建

```bash
npm run typecheck
npm run lint
npm run build
```
