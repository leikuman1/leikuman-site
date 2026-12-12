---
title: "云边协同踩坑：Tailscale 私网直连、33 秒静默断连与双实例互踢"
date: "2026-12-03"
summary: "记录 Rust/Tauri 桌面边缘节点 svior-desktop 从 SSH 隧道演进至 Tailscale Serve 零 Token WSS 直连的排障全过程。"
category: "系统架构"
series: "Svior 架构手记"
seriesOrder: 4
tags: ["云边协同", "Rust/Tauri", "Svior", "踩坑复盘"]
status: "draft"
projectName: "Svior"
projectUrl: "https://leikuman1.github.io/svior-showcase/"
---

> 本文为写作大纲占位文件（`src/content/posts/edge-node-tailscale-wss-pitfalls.md`），后续可直接替换为完整正文。

## 1. 为什么选择反向 WSS + Tailscale Serve？

- 无需在家庭/办公电脑上开公网端口，也无需手动轮换隧道 Token。

## 2. BUG-02：桌面端双实例互踢

- 未加单实例锁导致重启/唤醒时并发连入，云端顶号时旧 RPC 挂起。
- 桌面端增加单实例互斥锁，云端 `NodeRegistry` 顶替旧连接时立刻 fail-fast。

## 3. BUG-03：33 秒静默断连与离线 waiting_node 续跑

- 客户端加入定时 `ping/pong` 心跳与指数退避重连；后台任务遇到设备离线自动转 `waiting_node`，节点重连后自动唤醒续跑。
