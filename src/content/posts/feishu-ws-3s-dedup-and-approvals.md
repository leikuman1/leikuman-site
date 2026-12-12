---
title: "飞书官方长连接实战：3 秒超时防重发、SQLite 持久去重与卡片审批"
date: "2026-12-02"
summary: "拆解 Svior 如何用隔离守护线程跑 lark-oapi 长连接，通过毫秒级 ACK、SQLite 唯一索引跨重启去重和 2.5s 审批预算构建可靠移动协作闭环。"
category: "工程实践"
series: "Svior 架构手记"
seriesOrder: 3
tags: ["飞书通道", "权限治理", "Svior", "踩坑复盘"]
status: "draft"
projectName: "Svior"
projectUrl: "https://leikuman1.github.io/svior-showcase/"
---

> 本文为写作大纲占位文件（`src/content/posts/feishu-ws-3s-dedup-and-approvals.md`），后续可直接替换为完整正文。

## 1. 飞书 3 秒重发机制的三层防御

1. **普通消息毫秒级 ACK**：`on_im_receive` 仅通过 `asyncio.run_coroutine_threadsafe` 投递任务后立刻返回，不等待 LLM。
2. **SQLite 唯一索引跨重启去重**：以 `feishu:{message_id}` 写入 `messages(msg_key)`，捕获 `IntegrityError` 静默丢弃重推。
3. **交互审批卡片 2.5s 硬预算**：`card.action.trigger` 在 2.5s 内只完成状态唤醒并原地刷新卡片。

## 2. 隔离事件循环与 BUG-06 多端串台修复

- 规避 `lark-oapi` 抢占模块级 event loop 与 FastAPI/Uvicorn 冲突。
- 抽离 `ConversationService` 隔离飞书多会话上下文，同时保持桌面端实时同步。
