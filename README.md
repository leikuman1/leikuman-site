# leikuman-site

Bao Shiyu (`leikuman1`) 的 **Markdown 工程博客** 与 **Svior** 个人智能体中枢项目展示页，基于 **Vite + React 19 + TypeScript + Tailwind CSS v4** 构建。

## 路由结构

- `/` — **工程博客首页（核心）**：文章列表、标签筛选、关键词搜索与 Svior 专题入口
- `/blog/:slug` — **单篇 Markdown 文章**：自动生成目录 TOC、代码高亮、双向关联回 Svior 架构
- `/svior` — **Svior 项目全景展示页**（同时兼容 `/projects/svior` 重定向）：可交互系统架构图、多端预览与数据视图、核心工程亮点、生产排障实录与演进里程碑

## 本地开发与构建

```bash
npm install
npm run dev
npm run check
npm run build
```

## 写作与替换实机截图

1. **新增文章**：直接在 `src/content/posts/` 下新建 `.md` 文件，按 Frontmatter 格式写明 `title / date / summary / tags / status / project` 即可自动收录。
2. **替换 Svior 实机截图**：将 PNG 截图放到 `public/images/svior/` 对应文件名即可自动替换交互示意图：
   - `public/images/svior/webui.png`
   - `public/images/svior/feishu.png`
   - `public/images/svior/desktop.png`
   - `public/images/svior/eval.png`
