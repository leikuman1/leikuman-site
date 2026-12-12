---
title: "全栈性能实战：把 Context Window 切换卡顿和首屏三步瀑布流打下来"
date: "2026-12-01"
summary: "从 686 KB 到 60 KB（热启动 -91.3%）：后端哈希共享池去重、GZip 与 immutable 缓存，叠加前端 SWR 缓存与首帧直跳并行拉取。"
category: "工程实践"
series: "Svior 架构手记"
seriesOrder: 2
tags: ["全栈性能", "React", "Svior"]
status: "draft"
projectName: "Svior"
projectUrl: "https://leikuman1.github.io/svior-showcase/"
---

> 本文为写作大纲占位文件（`src/content/posts/fullstack-perf-context-and-startup.md`），后续可直接替换为完整正文。

## 1. 上下文调试器的重复传输与闪烁问题（BUG-04）

- 后端按 `system_hash` / `tools_hash` 抽出顶层共享池 `shared_systems` / `shared_tools`，并做冷读回填进程内存。
- 前端实现 SWR 内存缓存（LRU 24）+ inflight 去重 + 140ms 防抖，切换 Tab 达成 `0 ms` 瞬切。

## 2. 首屏启动流量实测对比（BUG-07）

| 指标 | 优化前 | 优化后 | 降幅 |
| :--- | ---: | ---: | :---: |
| `/api/snapshot` | 114.6 KB | 9.2 KB | -91.9% |
| 首次冷启动总流量 | ~686 KB | ~189 KB | -72.4% |
| 二次热启动总流量 | ~686 KB | ~60 KB | -91.3% |
