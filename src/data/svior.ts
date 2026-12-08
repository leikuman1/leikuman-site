export interface ArchNode {
  id: string
  layer: 'client' | 'control' | 'runtime' | 'storage'
  title: string
  subtitle: string
  summary: string
  problem: string
  solution: string
  metrics: string[]
  files: string[]
  blogSlug: string
  blogTitle: string
}

export interface EngineeringHighlight {
  id: string
  category: string
  title: string
  metric: string
  pain: string
  design: string
  result: string
  sourceHint: string
  blogSlug: string
}

export interface BugLogItem {
  id: string
  phase: string
  title: string
  symptom: string
  rootCause: string
  fix: string
  blogSlug: string
}

export interface ShowcaseTab {
  id: 'webui' | 'feishu' | 'desktop' | 'eval'
  label: string
  title: string
  caption: string
  screenshotPath: string
  highlights: string[]
}

export const SVIOR_META = {
  name: 'Svior',
  subtitle: '个人智能体中枢 · Personal Agent Harness',
  tagline:
    '面向长期协作场景的轻量 AI Agent 运行底座。从 0 构建原生 OpenAI SDK ReAct 运行时、KV-Cache 友好的 128K 长上下文引擎、Rust/Tauri 本机边缘节点与飞书官方长连接审批闭环。',
  repoUrl: 'https://github.com/leikuman1/svior',
  desktopRepoUrl: 'https://github.com/leikuman1/svior-desktop',
  stats: [
    { label: '工程迭代阶段', value: '40 Phases', detail: '持续演进至原生 OpenAI SDK 运行时' },
    { label: '后端自动化回归', value: '321 Passed', detail: 'pytest 单元/集成/离线全链路烟测' },
    { label: '热启动流量降幅', value: '-91.3%', detail: '686 KB → 60 KB · 消除首屏串行瀑布' },
    { label: '消融评测通过率', value: '10 / 10', detail: 'System Prompt vs Tool Schema 实模对比' },
  ],
} as const

export const ARCH_NODES: ArchNode[] = [
  {
    id: 'webui',
    layer: 'client',
    title: 'React + TS 原生工作台',
    subtitle: '思考链流式 · Context 调试器 · SWR',
    summary: '纯黑白桌面/移动端自适应 WebUI，内置实时推理过程胶囊与 Context Window 透视侧边栏。',
    problem: '传统套壳 ChatUI 是上下文黑盒，切换会话或查看调试快照时容易闪烁卡顿，首屏加载存在 3 步串行瀑布流。',
    solution: '前端实现 SWR 内存缓存（LRU 24 会话）+ inflight 并发去重 + 140ms 防抖；首帧直跳上次会话并行拉取数据。',
    metrics: ['切 Tab 0ms 瞬切', '首屏冷启动 -72.4%', '双视口实机验收'],
    files: ['webui/src/App.tsx', 'webui/src/state/contextDebugStore.ts'],
    blogSlug: 'fullstack-perf-context-and-startup',
    blogTitle: '全栈性能实战：Context Window 与首屏加速',
  },
  {
    id: 'desktop-edge',
    layer: 'client',
    title: 'svior-desktop (Tauri + Rust)',
    subtitle: 'Tailscale WSS 直连 · 本机边缘节点',
    summary: '原生 Rust 桌面端通过 Tailscale Serve 私网反向 WSS 挂载本机目录，零公网暴露即可云边协同。',
    problem: '跨公网访问本机文件既难保证安全，又遇到桌面端双实例互踢与 33 秒静默断连问题。',
    solution: 'Tailscale 私网零 Token 直连 + 客户端单实例互斥锁 + WS 定时 ping/pong 保活与指数退避重连 + 顶号立即 fail-fast。',
    metrics: ['0 公网端口暴露', '33s 静默断连根治', 'SHA-256 跨机验真'],
    files: ['svior-desktop/src-tauri/src/node_engine.rs', 'svior/nodes.py'],
    blogSlug: 'edge-node-tailscale-wss-pitfalls',
    blogTitle: '云边协同踩坑：Tailscale 直连与 33 秒断连修复',
  },
  {
    id: 'feishu',
    layer: 'client',
    title: '飞书自建应用通道',
    subtitle: '官方长连接 · 防抖合批 · Card 2.0 审批',
    summary: '免公网域名与 Webhook 的飞书官方长连接机器人，支持手机端连发合批对话与交互式工具审批卡片。',
    problem: '飞书超过 3 秒无 ACK 会重发消息，且 SDK 事件循环与 FastAPI 冲突，多端同步早期存在上下文串台。',
    solution: '隔离守护线程跑 WS Loop，普通消息毫秒级异步投递 + SQLite 唯一索引跨重启去重；审批卡片硬控 2.5s 预算幂等回写。',
    metrics: ['< 3s 防重发 ACK', '2.5s 审批回调预算', '1.8s 连发防抖合并'],
    files: ['svior/channels/feishu.py', 'svior/chat_router.py', 'svior/conversations.py'],
    blogSlug: 'feishu-ws-3s-dedup-and-approvals',
    blogTitle: '飞书长连接实战：3 秒防重发与卡片审批',
  },
  {
    id: 'control-gov',
    layer: 'control',
    title: 'FastAPI · EventBus · 三档治理',
    subtitle: '先落库后分发 · ask / auto / full_auto',
    summary: '统一控制面承担 REST/WS 推流、跨分片密钥脱敏与 fnmatch 命名空间级工具权限矩阵。',
    problem: 'Agent 具备 Shell 与跨机文件操作能力，若无硬边界治理与事件持久化，极易引发越权与密钥泄露。',
    solution: 'EventBus 强制先落 SQLite 再广播，并分离瞬时流式通道；Governance 强制工作区防穿越、凭据脱敏与高危 Shell 审批。',
    metrics: ['/api/snapshot -91.9%', 'GZip + 1 年 immutable', '跨分片流式脱敏'],
    files: ['svior/web/server.py', 'svior/bus.py', 'svior/governance.py'],
    blogSlug: 'fullstack-perf-context-and-startup',
    blogTitle: '全栈性能实战：Context Window 与首屏加速',
  },
  {
    id: 'react-runtime',
    layer: 'runtime',
    title: '原生 OpenAI SDK ReActRunner',
    subtitle: '去 LangChain · 同轮思考续传 · 熔断降级',
    summary: 'Phase 40 移除 Deep Agents/LangChain，直接基于官方 OpenAI SDK 实现透明可控的 ReAct 推理循环。',
    problem: '重框架抽象隐藏上下文拼装细节，难以精确控制 reasoning_content 续传、KV-Cache 前缀与工具异常降级。',
    solution: '自研轻量 ReActRunner：预算预扣、同轮 reasoning_content 续传与跨轮剥离、httpx 超时兜底降级与 LLM 熔断切备用模型。',
    metrics: ['321 项回归全通过', '零黑盒框架依赖', '工具超时优雅降级'],
    files: ['svior/runtime/loop.py', 'svior/runtime/llm.py', 'svior/runtime/registry.py'],
    blogSlug: 'native-openai-sdk-react-runtime',
    blogTitle: '为什么移除 LangChain：原生 OpenAI SDK ReAct 运行时',
  },
  {
    id: 'context-guard',
    layer: 'runtime',
    title: 'Context Engine & Context Guard',
    subtitle: '128K 前缀保留压缩 · 抗历史拒绝锚定',
    summary: '保持静态 System 前缀稳定以最大化 KV-Cache 命中，并通过事件驱动提醒消除历史锚定幻觉。',
    problem: '滑窗截断会直接打穿 KV-Cache；且本机节点上线后，模型受历史“设备离线”对话锚定仍拒绝调用工具。',
    solution: '128K/100K 阈值触发 Prefix-Preserving 摘要检查点；env_fingerprint 变更时在最新 user 尾附带一次性 system-reminder。',
    metrics: ['静态前缀高缓存命中', '10/10 消融评测通过', '重复报错自动限流'],
    files: ['svior/context.py', 'svior/context_guard.py', 'svior/runtime/prompts.py'],
    blogSlug: 'kv-cache-context-and-anchoring',
    blogTitle: '长上下文 KV-Cache 保护与“历史拒绝锚定”排障',
  },
  {
    id: 'orchestrator',
    layer: 'runtime',
    title: '轻量 Orchestrator & Worktree',
    subtitle: 'SQLite 租约栅栏 · Git Worktree 隔离',
    summary: '将长时开发任务从主对话解耦，独立在 detached Git Worktree 中执行，支持崩溃接管与离线挂起续跑。',
    problem: '后台长任务直接改主工作区风险高，且本机设备临时离线会导致任务直接失败中断。',
    solution: 'SQLite owner/generation 租约栅栏防双跑；可选 Git Worktree 隔离；设备离线自动进入 waiting_node，上线自动唤醒续跑。',
    metrics: ['租约栅栏幂等执行', 'Worktree 零污染', 'waiting_node 自动唤醒'],
    files: ['svior/orchestration/orchestrator.py', 'svior/orchestration/worktree.py'],
    blogSlug: 'edge-node-tailscale-wss-pitfalls',
    blogTitle: '云边协同踩坑：Tailscale 直连与 33 秒断连修复',
  },
  {
    id: 'sqlite-store',
    layer: 'storage',
    title: 'SQLite WAL + 四层隔离记忆',
    subtitle: 'context_entries 写穿 · FTS5 + 向量降级',
    summary: '按领域拆分的 5 模块 SQLite WAL 存储与四层记忆体系（偏好 / 任务摘要 / 会话 / 语义），单机零外部运维。',
    problem: '多端会话、飞书去重、上下文日志与长期记忆混在一起极易膨胀，且外部向量库在单机部署中运维成本过高。',
    solution: 'SQLite WAL 写穿 context_entries；messages 表唯一索引跨重启幂等；MemoryStore 优先 FTS5 + 可选向量混合检索并按作用域严格隔离。',
    metrics: ['5 领域模块拆分', '跨重启消息去重', '零外部 DB 依赖'],
    files: ['svior/storage/base.py', 'svior/storage/context_log.py', 'svior/memory.py'],
    blogSlug: 'prompt-vs-schema-ablation-eval',
    blogTitle: '一次 Agent 消融实验：System Prompt vs Tool Schema',
  },
]

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlight[] = [
  {
    id: 'native-react',
    category: 'Agent Runtime',
    title: '去 LangChain 化：原生 OpenAI SDK ReAct 引擎',
    metric: '321 tests · 0 框架黑盒',
    pain: '重型 Agent 框架屏蔽了消息拼装、推理字段与异常边界，导致思考链泄漏进历史或单次工具超时击穿整轮对话。',
    design: '直接基于官方 OpenAI SDK 构建 ReActRunner：预算预扣、同轮 reasoning_content 续传 + 跨轮剥离、httpx 超时转可恢复工具错误与 LLM 熔断降级。',
    result: '运行时代码完全透明可控，321 项后端回归测试全量通过，单次 web_fetch 超时不再中断会话。',
    sourceHint: 'svior/runtime/loop.py · llm.py',
    blogSlug: 'native-openai-sdk-react-runtime',
  },
  {
    id: 'kv-cache-guard',
    category: 'Context Engineering',
    title: 'KV-Cache 前缀保护与抗“历史拒绝锚定”',
    metric: '128K / 100K Prefix-Preserving',
    pain: '传统滑窗截断频繁破坏 Prompt 前缀导致 KV-Cache 失效；且历史多轮“无法连接电脑”会锚定模型，在设备上线后仍拒绝调用工具。',
    design: '采用 SQLite WAL 写穿日志 + 128K/100K 前缀保留摘要检查点；env_fingerprint 仅在环境变化时于最新 user 尾部注入一次性 system-reminder。',
    result: '静态 System 前缀保持稳定命中缓存，同时彻底根治节点状态切换后的历史拒绝锚定问题。',
    sourceHint: 'svior/context.py · context_guard.py',
    blogSlug: 'kv-cache-context-and-anchoring',
  },
  {
    id: 'edge-tailscale',
    category: '云边协同 · Rust/Tauri',
    title: 'Tailscale 私网零 Token 直连与边缘节点保活',
    metric: '0 公网端口 · 33s 断连根治',
    pain: '云端 Agent 无法安全读写本机工作区；早期版本还先后遭遇桌面端双实例互踢与 33 秒静默 WS 断连。',
    design: 'svior-desktop（Tauri v2 + Rust）通过 Tailscale Serve 反向 WSS 挂载本机目录，加入单实例互斥锁、定时 ping/pong 心跳与离线 waiting_node 自动唤醒。',
    result: '实现零公网暴露、免手动 Token 的稳定云边文件协同，跨机写入附带 SHA-256 校验。',
    sourceHint: 'svior/nodes.py · svior-desktop',
    blogSlug: 'edge-node-tailscale-wss-pitfalls',
  },
  {
    id: 'feishu-channel',
    category: '移动协作与权限治理',
    title: '飞书官方长连接：3 秒防重发与 Card 2.0 审批',
    metric: '2.5s 回调预算 · 跨重启去重',
    pain: '国内服务器部署 Webhook 需域名备案与公网暴露；且飞书超 3 秒未 ACK 会重复推送消息，高危命令缺乏移动端审批闭环。',
    design: '隔离守护线程运行 lark-oapi WS 长连接：普通消息毫秒级异步投递 + SQLite 唯一索引幂等去重 + 1.8s 连发防抖；审批按钮 2.5s 内就地回写卡片。',
    result: '零公网配置打通飞书私聊/群聊与桌面端双端同步，手机端一键审批云端或本机高危工具。',
    sourceHint: 'svior/channels/feishu.py · chat_router.py',
    blogSlug: 'feishu-ws-3s-dedup-and-approvals',
  },
  {
    id: 'fullstack-perf',
    category: '全栈性能优化',
    title: 'Context Window 共享池去重与首屏瀑布流消除',
    metric: '热启动 -91.3% · 0ms 瞬切',
    pain: '切换会话/调试 Tab 反复闪烁卡顿（每次重传 8 份完整 system/tools ~110KB）；冷启动存在 3 步串行请求瀑布流（~686KB）。',
    design: '后端按 system_hash/tools_hash 抽出顶层共享池 + 冷读回填内存 + GZip & immutable 缓存头；前端加 SWR 缓存与首帧直跳并行拉取。',
    result: '/api/snapshot 降幅 -91.9%，冷启动总流量降 72.4%，热启动仅 ~60KB，Tab 切换 0ms 瞬时响应。',
    sourceHint: 'svior/context_debug.py · contextDebugStore.ts',
    blogSlug: 'fullstack-perf-context-and-startup',
  },
  {
    id: 'prompt-ablation',
    category: 'AgentOps & Eval',
    title: '实模消融实验：System Prompt vs Tool Schema',
    metric: '33 次实模运行 · 10/10 vs 8/10',
    pain: '工程实践中常纠结工具路由规则该留在 System Prompt 还是全部下沉到 Tool Schema，拍脑袋决策缺乏数据支撑。',
    design: '在隔离环境构造 3 组变量（全量 `<tools>` / 纯 Schema / 混合精简）× 11 个多轮用例（含边缘节点工具），真实截获 API 请求与缓存统计。',
    result: '全量精简路由组达成 10/10（100%）通过率，高于纯 Schema（90%）与混合组（80%），以实测数据固化 Prompt 分层架构。',
    sourceHint: 'evals/ · docs/evals/phase-37',
    blogSlug: 'prompt-vs-schema-ablation-eval',
  },
]

export const BUG_LOGS: BugLogItem[] = [
  {
    id: 'BUG-01',
    phase: 'Phase 29',
    title: '边缘节点上线后仍回答“无法连接电脑”（拒绝锚定）',
    symptom: '历史多轮否定回答压过新绑定的设备工具，模型直接沿用旧结论拒绝调用。',
    rootCause: '运行时未向模型同步在线状态变化，纯靠工具列表变化难以推翻长对话历史锚定。',
    fix: '引入 env_fingerprint 变更检测，仅在状态变化时于最新 user 消息尾部一次性附带 system-reminder，零破坏 KV-Cache。',
    blogSlug: 'kv-cache-context-and-anchoring',
  },
  {
    id: 'BUG-03',
    phase: 'Phase 33',
    title: '桌面端直连/隧道约 33 秒静默断连',
    symptom: '长连接空闲 33 秒后无报错断连，下一次本机文件 RPC 调用卡死超时。',
    rootCause: '中间链路提前回收无流量 WebSocket，且节点客户端未发送定时保活心跳。',
    fix: '切换 Tailscale Serve 私网 HTTPS/WSS 免 Token 直连，客户端增加定期 ping/pong 保活与指数退避重连。',
    blogSlug: 'edge-node-tailscale-wss-pitfalls',
  },
  {
    id: 'BUG-04 / 07',
    phase: 'Phase 34 & 37',
    title: 'Context 调试 Tab 切换卡顿与冷启动 3 步串行瀑布',
    symptom: '切 Tab 闪烁重载 110KB 快照；首次打开页面需 3 步串行请求，总流量达 686KB。',
    rootCause: '快照重复序列化 8 份 system/tools；缺 GZip 与 immutable 头；前端先等 sessions 再跳路由。',
    fix: '后端哈希共享池去重 + GZip + 缓存头；前端 SWR 缓存与首帧 localStorage 直跳并行拉取，热启动降至 60KB。',
    blogSlug: 'fullstack-perf-context-and-startup',
  },
  {
    id: 'BUG-06',
    phase: 'Phase 37',
    title: '飞书私聊对话串台进桌面端新会话 Context Window',
    symptom: '飞书发消息后，桌面端当前激活的新对话窗口里意外出现飞书推理上下文。',
    rootCause: '飞书管理员共用 legacy scope，且前端 WS 同步在无 web_session_id 时回退挂载到了当前激活会话。',
    fix: '抽离 ConversationService 独立管理飞书多会话（仅长期记忆共享），移除前端危险回退兜底。',
    blogSlug: 'feishu-ws-3s-dedup-and-approvals',
  },
  {
    id: 'BUG-08',
    phase: 'Phase 40',
    title: '单次 web_fetch ReadTimeout 击穿整轮对话',
    symptom: '联网查询时单个目标网页 20s 读超时，导致整个 ReAct 回合异常终止。',
    rootCause: 'httpx.ReadTimeout 继承自 httpx.HTTPError 而非内置 TimeoutError，工具层与循环层双双漏捕。',
    fix: 'WebToolProvider 与 ReActRunner 统一捕获 httpx.HTTPError 转为可恢复工具降级提示，模型可换源继续回答。',
    blogSlug: 'native-openai-sdk-react-runtime',
  },
]

export const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: 'webui',
    label: 'WebUI & Context 调试器',
    title: '纯黑白原生工作台 · 实时思考链与上下文透视',
    caption: '左侧会话与实时思考链/工具步骤胶囊，右侧直看每一轮真实发送给模型的 System、Tools、Token 预算与 KV-Cache 命中率。',
    screenshotPath: '/images/svior/webui.png',
    highlights: ['同轮 reasoning_content 流式折叠', 'Context Window 哈希共享池 + SWR 0ms 切换', '实时 KV-Cache 命中率监控'],
  },
  {
    id: 'feishu',
    label: '飞书长连接 & 审批卡片',
    title: '手机端连发防抖对话 · Card 2.0 交互式审批',
    caption: '零公网暴露直连飞书，连续多条碎片消息 1.8s 自动合批，高危 Shell 命令推送交互卡片 2.5s 内就地回写审批结果。',
    screenshotPath: '/images/svior/feishu.png',
    highlights: ['无需公网域名/Webhook', 'SQLite 唯一索引跨重启防重发', '飞书 ↔ 桌面端多会话实时同步'],
  },
  {
    id: 'desktop',
    label: 'Tauri + Rust 边缘节点',
    title: 'svior-desktop · 本机工作区安全挂载',
    caption: '轻量原生 Rust 桌面伴侣，经由 Tailscale 私网 WSS 将本机授权目录安全暴露为云端 Agent 工具。',
    screenshotPath: '/images/svior/desktop.png',
    highlights: ['单实例互斥锁防互踢', 'WS 心跳保活 + 顶号 fail-fast', '离线挂起 waiting_node 上线续跑'],
  },
  {
    id: 'eval',
    label: '性能优化 & 消融评测',
    title: '可量化的工程证据 · 冷启动优化与实模 Eval',
    caption: '所有架构决策均有实测数据支撑：线上 Debian 12 抓包流量对比与 33 次真实多轮 API 消融评测。',
    screenshotPath: '/images/svior/eval.png',
    highlights: ['/api/snapshot 体积 -91.9%', '二次启动传输 ~60 KB (-91.3%)', 'Prompt vs Schema 消融 10/10'],
  },
]
