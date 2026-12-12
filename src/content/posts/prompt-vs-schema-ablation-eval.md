---
title: "一次 Agent 消融实验：工具路由规则写进 System Prompt 还是 Tool Schema？"
date: "2026-11-30"
summary: "在 Debian 12 隔离环境下完成 3 组对照 × 11 个真实多轮用例（33 次实模运行），用数据验证 Prompt 与 Tool Schema 的分工边界。"
category: "AI Agent"
series: "Svior 架构手记"
seriesOrder: 1
tags: ["AgentOps & Eval", "Context Engineering", "Svior"]
status: "draft"
projectName: "Svior"
projectUrl: "https://leikuman1.github.io/svior-showcase/"
---

> 本文为写作大纲占位文件（`src/content/posts/prompt-vs-schema-ablation-eval.md`），后续可直接替换为完整正文。

## 1. 实验设计

- 三组对照：`Variant A（全量精简 <tools>）`、`Variant B（纯 Tool Schema）`、`Variant C（混合精简）`。
- 覆盖 12 个内置工具 + 3 个模拟边缘节点工具，在隔离临时目录执行真实 API 往返并采集 `cached_tokens`。

## 2. 核心结论

- **Variant A（现状全量精简路由）**：10 / 10（100%）通过率。
- **Variant B（纯 Schema）**：9 / 10（90%）。
- **Variant C（混合精简）**：8 / 10（80%）。
- 结论：在 System Prompt 保留高信噪比工具路由规则，比完全依赖分散的 Tool Schema 描述更稳定。
