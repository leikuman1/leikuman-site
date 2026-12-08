# leikuman-site

Bao Shiyu (`leikuman1`) 的个人工程主页、**Svior** 个人智能体中枢全景展示页与 Markdown 工程博客，基于 **Vite + React 19 + TypeScript + Tailwind CSS v4** 构建。

## 路由结构

- `/` — 个人工程主页（AI Agent 全栈工程师定位 + Svior 旗舰项目入口 + 精选踩坑博文 + 更多 Agent 仓库）
- `/projects/svior` — Svior 深度展示页（可交互系统架构图、多端预览与数据视图、6 大工程亮点、生产排障实录、架构演进里程碑）
- `/blog` & `/blog/:slug` — 零后端 Markdown 工程博客（标签筛选、全文搜索、自动 TOC、语法高亮、双向关联 Svior）

## 本地开发

```bash
npm install
npm run dev
```

检查类型并构建（同时生成 `dist/404.html` 以支持 GitHub Pages SPA 路由）：

```bash
npm run check
npm run build
```

## 写作与替换实机截图

1. **新增文章**：直接在 `src/content/posts/` 下新建 `.md` 文件，顶部按 Frontmatter 格式写明 `title / date / summary / tags / status / project` 即可自动收录。
2. **替换 Svior 实机截图**：将 PNG 截图放到 `public/images/svior/` 下对应文件名即可自动替换交互示意图：
   - `public/images/svior/webui.png`
   - `public/images/svior/feishu.png`
   - `public/images/svior/desktop.png`
   - `public/images/svior/eval.png`

## 部署至 `leikuman1.github.io`

- 本仓库自带 `.github/workflows/deploy.yml`：
  - 在 `leikuman-site` 仓库启用 GitHub Pages（Source 选择 **GitHub Actions**）即可先在 `https://leikuman1.github.io/leikuman-site/` 预览。
  - 内容完善后，将本仓库直接推送至 `leikuman1/leikuman1.github.io` 并开启 GitHub Actions 部署，工作流会自动识别根域名并以 `VITE_BASE_PATH=/` 发布至 `https://leikuman1.github.io/`。
