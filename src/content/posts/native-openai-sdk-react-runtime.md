---
title: "为什么我移除了 LangChain：用原生 OpenAI SDK 重写 ReAct 运行时"
date: "2026-12-06"
summary: "记录 Svior Phase 40 从 Deep Agents / LangChain 切回官方 OpenAI SDK 原生 ReAct 循环的动机、同轮思考续传设计与 httpx.ReadTimeout 排障。"
category: "AI Agent"
series: "Svior 架构手记"
seriesOrder: 6
pinned: true
tags: ["Agent Runtime", "Svior", "踩坑复盘"]
status: "draft"
projectName: "Svior"
projectUrl: "https://leikuman1.github.io/svior-showcase/"
---

> 本文为写作大纲占位文件（`src/content/posts/native-openai-sdk-react-runtime.md`），后续可直接替换为完整正文。

## 1. 为什么要做“去框架化”？

- 黑盒框架隐藏了真实发给模型的消息序列、Token 预算与异常边界。
- 深度推理模型需要精确控制同轮 `reasoning_content` 续传与跨轮剥离。

## 2. 原生 ReActRunner 的核心循环

```python
# 预算预扣 + 工具执行隔离 + 同轮思考续传
# 源码参考：svior/runtime/loop.py
```

## 3. BUG-08 复盘：httpx.ReadTimeout 击穿整轮对话

- **现象**：联网查询单次 `web_fetch` 超时导致整轮对话异常终止。
- **根因**：`httpx.ReadTimeout` 继承自 `httpx.HTTPError`，而非 Python 内置 `TimeoutError`。
- **修复**：工具层与循环层统一捕获并降级为可恢复提示，让模型换源继续。
