# leikuman-site

Bao Shiyu (`leikuman1`) 的个人技术博客，基于 **Vite + React 19 + TypeScript + Tailwind CSS v4** 构建，纯 Markdown 驱动、无后端依赖，面向长期维护与阅读体验设计。

## 功能体系

- **文章流与分类筛选** (`/`): 支持分类切换、实时筛选、置顶标记与专栏入口。
- **专栏体系** (`/series`、`/series/:slug`): 按 `series` + `seriesOrder` 自动聚合多篇系列文章，并在正文页提供折叠章节目录与专栏内上下篇跳转。
- **时间线归档** (`/archive`): 按年份聚合展示全部记录，支持按分类快速收敛时间线。
- **标签索引** (`/tags`、`/tags/:tag`): 结构化标签目录与统计计数。
- **全局全文检索** (`⌘K` / `Ctrl+K` / `/`): 键盘导航检索标题、摘要、标签、分类、专栏及正文片段。
- **草稿过滤与预览**:
  - `npm run dev` 本地开发默认展示草稿，并支持顶部一键切换「含草稿 / 正式视图」。
  - 生产构建默认完全隐藏 `status: "draft"` 文章；如需在线私有预览，可在地址栏附加 `?drafts=1`（或在构建时设置 `VITE_SHOW_DRAFTS=true`）。
- **阅读体验**: 阅读进度条、右侧滚动联动 TOC、移动端折叠目录、代码块语言标识与一键复制、深浅色主题切换。

## 写作方式

在 `src/content/posts/` 下新增 `.md` 文件，或使用脚手架命令创建：

```bash
npm run new -- my-post-slug --title "文章标题" --category "工程实践" --tags "TypeScript,Vite"
```

支持的 Frontmatter 字段：

```yaml
---
title: "文章标题"
date: "2026-12-12"
updated: "2026-12-15"        # 可选：更新日期
summary: "一句话摘要"
category: "工程实践"          # 分类（默认：随笔笔记）
series: "专栏名称"            # 可选：归属专栏
seriesOrder: 1               # 可选：专栏内章节序号
tags: ["标签1", "标签2"]
status: "published"          # published | draft
pinned: false                # 可选：首页置顶
projectName: "Svior"         # 可选：关联项目名
projectUrl: "https://..."    # 可选：关联项目展示页
---
```

## 本地开发与构建

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

## 后续接管 `leikuman1.github.io` 说明

`.github/workflows/deploy.yml` 已自动适配根路径部署：当代码托管至 `leikuman1/leikuman1.github.io` 且仓库 Pages Source 设为 **GitHub Actions** 时，`VITE_BASE_PATH` 会自动切换为 `/`。切换前可将旧 Hexo 站点的 `main` 分支另存为 `legacy-hexo` 分支留档。
