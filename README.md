# leikuman-site（独立工程博客）

Bao Shiyu (`leikuman1`) 的纯净 **Markdown 工程博客**（计划用于替换 `leikuman1.github.io`），基于 **Vite + React 19 + TypeScript + Tailwind CSS v4** 构建，不绑定任何单一项目。

## 特性

- **零后端写作**：向 `src/content/posts/` 添加 `.md` 文件即可自动收录、统计阅读时长、提取标签与目录 TOC。
- **可选项目外链**：单篇文章可在 Frontmatter 中填写可选的 `projectName` 与 `projectUrl`，自然链接至对应独立项目展示页，博客本身与具体项目完全解耦。
- **路由结构**：`/`（文章列表、搜索、标签筛选）与 `/blog/:slug`（文章正文、语法高亮、右侧目录）。

## 本地开发与构建

```bash
npm install
npm run dev
npm run check
npm run build
```
