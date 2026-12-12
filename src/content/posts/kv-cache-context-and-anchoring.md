---
title: "长上下文 Agent 的 KV-Cache 保护与“历史拒绝锚定”排障实录"
date: "2026-12-04"
summary: "围绕 128K/100K Prefix-Preserving 摘要检查点、SQLite WAL 写穿日志，以及用 env_fingerprint 解决节点上线后的历史拒绝锚定。"
category: "AI Agent"
series: "Svior 架构手记"
seriesOrder: 5
tags: ["Context Engineering", "Svior", "踩坑复盘"]
status: "draft"
projectName: "Svior"
projectUrl: "https://leikuman1.github.io/svior-showcase/"
---

> 本文为写作大纲占位文件（`src/content/posts/kv-cache-context-and-anchoring.md`），后续可直接替换为完整正文。

## 1. 滑窗截断为什么是 KV-Cache 杀手？

- 每次滑窗丢弃头部历史消息都会使前缀哈希完全失效。
- Svior 通过 SQLite WAL 写穿 `context_entries` 与 128K/100K 检查点压缩保留稳定静态前缀。

## 2. BUG-01：边缘节点上线后的“历史拒绝锚定”

- 多轮历史否定回答会压过新绑定的工具列表，使模型拒绝尝试调用。
- 解法：引入 `env_fingerprint` 变化检测，仅在环境变更时于最新 user 尾部一次性注入 `<system-reminder>`，既打破锚定又不破坏静态 System 前缀缓存。
