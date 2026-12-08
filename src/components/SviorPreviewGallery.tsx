import { useState } from 'react'
import { Check, CheckCircle2, Cpu, Laptop, ShieldAlert, Terminal } from 'lucide-react'
import { SHOWCASE_TABS, type ShowcaseTab } from '../data/svior'

function WebUIMockup() {
  return (
    <div className="grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 font-sans text-xs lg:grid-cols-12">
      {/* Left Sidebar */}
      <div className="hidden flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-2.5 lg:col-span-3 lg:flex">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between px-1.5 pb-1.5 text-[11px] font-semibold">
            <span>Svior</span>
            <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">● online</span>
          </div>
          {[
            { title: '排查本机 antilog 构建', active: true, badge: '飞书同步' },
            { title: 'Phase 40 原生 SDK 迁移', active: false, badge: '' },
            { title: 'Tailscale WSS 心跳测试', active: false, badge: '' },
          ].map((s) => (
            <div
              key={s.title}
              className={[
                'rounded px-2 py-1.5 text-[11px]',
                s.active
                  ? 'bg-[var(--accent)] font-medium text-[var(--accent-fg)]'
                  : 'text-[var(--fg-secondary)]',
              ].join(' ')}
            >
              <div className="truncate">{s.title}</div>
              {s.badge ? <div className="mt-0.5 text-[9px] opacity-75">{s.badge}</div> : null}
            </div>
          ))}
        </div>
        <div className="border-t border-[var(--border)] pt-2 font-mono text-[10px] text-[var(--fg-muted)]">
          node: win_laptop · 14ms
        </div>
      </div>

      {/* Center Chat & Reasoning */}
      <div className="space-y-2.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-3 lg:col-span-5">
        <div className="ml-auto max-w-[85%] rounded-lg bg-[var(--accent)] px-3 py-2 text-[11px] text-[var(--accent-fg)]">
          帮我检查本机 antilog 仓库最近一次提交的测试状态，顺便确认为什么 web_fetch 超时会中断。
        </div>

        <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--fg-muted)]">
            <Cpu className="h-3 w-3" />
            <span>Thinking · 1.4s（同轮 reasoning_content 续传）</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px]">
              <Terminal className="h-2.5 w-2.5" />
              node__win_laptop__glob
              <Check className="h-2.5 w-2.5 text-emerald-500" />
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px]">
              <Terminal className="h-2.5 w-2.5" />
              read svior/runtime/loop.py
              <Check className="h-2.5 w-2.5 text-emerald-500" />
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--fg-secondary)]">
            已通过边缘节点读取本机工作区。根因在于 <code className="font-mono text-[10px]">httpx.ReadTimeout</code>{' '}
            继承自 <code className="font-mono text-[10px]">HTTPError</code>，已在工具层与 ReActRunner 补齐兜底降级。
          </p>
        </div>
      </div>

      {/* Right Context Inspector */}
      <div className="space-y-2.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-3 font-mono lg:col-span-4">
        <div className="flex items-center justify-between text-[11px] font-semibold">
          <span>Context Window</span>
          <span className="text-[10px] text-emerald-600 dark:text-emerald-400">SWR 0ms</span>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-[10px] text-[var(--fg-muted)]">
            <span>Usage (128K Budget)</span>
            <span className="text-[var(--fg)]">18,420 / 128,000</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
            <div className="h-full w-[15%] rounded-full bg-[var(--fg)]" />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-[10px] text-[var(--fg-muted)]">
            <span>KV-Cache Hit Rate</span>
            <span className="text-emerald-600 dark:text-emerald-400">86.4%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
            <div className="h-full w-[86%] rounded-full bg-emerald-500" />
          </div>
        </div>

        <div className="space-y-1 border-t border-[var(--border)] pt-2 text-[10px] text-[var(--fg-secondary)]">
          <div className="flex justify-between">
            <span>system_hash</span>
            <span className="text-[var(--fg-muted)]">shared #a4f1c2</span>
          </div>
          <div className="flex justify-between">
            <span>tools_hash (15)</span>
            <span className="text-[var(--fg-muted)]">shared #9e08b7</span>
          </div>
          <div className="flex justify-between">
            <span>env_fingerprint</span>
            <span className="text-emerald-600 dark:text-emerald-400">synced</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeishuMockup() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-xs">
      <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--accent)] font-mono text-[10px] font-semibold text-[var(--accent-fg)]">
            S
          </span>
          <div>
            <div className="font-semibold text-[var(--fg)]">Svior 机器人</div>
            <div className="font-mono text-[10px] text-[var(--fg-muted)]">
              lark_oapi.ws.Client · 隔离守护线程长连接
            </div>
          </div>
        </div>
        <span className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
          Card 2.0
        </span>
      </div>

      <div className="rounded-lg border border-amber-500/40 bg-[var(--bg-subtle)] p-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--fg)]">
          <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
          Svior 工具执行审批
        </div>
        <div className="mt-2 space-y-1 text-[11px] text-[var(--fg-secondary)]">
          <div>
            <span className="font-medium text-[var(--fg)]">请求内容：</span>bash 命令行执行
          </div>
          <div>
            <span className="font-medium text-[var(--fg)]">审批编号：</span>
            <code className="font-mono text-[10px]">apr_7f92c1</code>
          </div>
        </div>
        <pre className="mt-2 overflow-x-auto rounded border border-[var(--border)] bg-[var(--bg)] p-2 font-mono text-[10px] text-[var(--fg-secondary)]">
          {`{"command": "uv run pytest -q tests/test_phase26_feishu.py"}`}
        </pre>
        <div className="mt-3 flex items-center gap-2">
          <span className="rounded-md bg-[var(--accent)] px-3 py-1 text-[11px] font-medium text-[var(--accent-fg)]">
            批准执行
          </span>
          <span className="rounded-md border border-[var(--border)] px-3 py-1 text-[11px] text-[var(--fg-secondary)]">
            拒绝
          </span>
          <span className="ml-auto font-mono text-[10px] text-[var(--fg-muted)]">
            callback &lt; 2.5s
          </span>
        </div>
      </div>
    </div>
  )
}

function DesktopMockup() {
  return (
    <div className="grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-xs sm:grid-cols-2">
      <div className="space-y-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--fg)]">
            <Laptop className="h-3.5 w-3.5" />
            svior-desktop (Tauri v2 · Rust)
          </span>
          <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">WSS Connected</span>
        </div>
        <div className="space-y-1.5 font-mono text-[11px] text-[var(--fg-secondary)]">
          <div className="flex justify-between">
            <span className="text-[var(--fg-muted)]">Transport</span>
            <span>Tailscale Serve WSS</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--fg-muted)]">Auth</span>
            <span>Private Tailnet (Zero-Token)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--fg-muted)]">Keepalive</span>
            <span>ping/pong · 0 silent drops</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--fg-muted)]">Instance Lock</span>
            <span>Single-instance mutex</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3">
        <div className="font-mono text-[11px] font-semibold text-[var(--fg)]">Mounted Workspaces</div>
        {[
          { name: 'svior', path: 'D:\\project\\svior', mode: 'rw · sha256' },
          { name: 'svior-desktop', path: 'D:\\project\\svior-desktop', mode: 'rw · sha256' },
          { name: 'antilog', path: 'D:\\project\\antilog', mode: 'ro · mounted' },
        ].map((ws) => (
          <div
            key={ws.name}
            className="flex items-center justify-between rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5"
          >
            <div>
              <div className="font-mono text-[11px] font-medium text-[var(--fg)]">{ws.name}</div>
              <div className="font-mono text-[10px] text-[var(--fg-muted)]">{ws.path}</div>
            </div>
            <span className="font-mono text-[10px] text-[var(--fg-secondary)]">{ws.mode}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function EvalMockup() {
  const perfBars = [
    { label: '优化前冷/热启动流量', value: '686 KB', pct: 100, muted: true },
    { label: '优化后首次冷启动（GZip + 瘦身）', value: '189 KB (-72.4%)', pct: 28, muted: false },
    { label: '优化后二次热启动（immutable 缓存）', value: '60 KB (-91.3%)', pct: 9, muted: false },
  ]
  const evalBars = [
    { label: 'Variant A · System 精简 <tools>', value: '10 / 10 (100%)', pct: 100 },
    { label: 'Variant B · 纯 Tool Schema', value: '9 / 10 (90%)', pct: 90 },
    { label: 'Variant C · 混合精简', value: '8 / 10 (80%)', pct: 80 },
  ]

  return (
    <div className="grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-xs md:grid-cols-2">
      <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
        <div className="font-semibold text-[var(--fg)]">Debian 12 线上首屏传输实测（Phase 37）</div>
        <div className="space-y-2.5">
          {perfBars.map((b) => (
            <div key={b.label} className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--fg-secondary)]">{b.label}</span>
                <span className="font-mono font-medium text-[var(--fg)]">{b.value}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div
                  className={[
                    'h-full rounded-full',
                    b.muted ? 'bg-zinc-400 dark:bg-zinc-600' : 'bg-emerald-500',
                  ].join(' ')}
                  style={{ width: `${b.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
        <div className="font-semibold text-[var(--fg)]">Prompt vs Tool Schema 实模消融（33 Runs）</div>
        <div className="space-y-2.5">
          {evalBars.map((b) => (
            <div key={b.label} className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--fg-secondary)]">{b.label}</span>
                <span className="font-mono font-medium text-[var(--fg)]">{b.value}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <div className="h-full rounded-full bg-[var(--fg)]" style={{ width: `${b.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TabVisual({ tab }: { tab: ShowcaseTab }) {
  const [imgFailed, setImgFailed] = useState(false)
  const resolvedSrc = `${import.meta.env.BASE_URL}${tab.screenshotPath.replace(/^\//, '')}`

  if (!imgFailed) {
    return (
      <img
        src={resolvedSrc}
        alt={tab.title}
        onError={() => setImgFailed(true)}
        className="w-full rounded-lg border border-[var(--border)] object-cover"
      />
    )
  }

  switch (tab.id) {
    case 'webui':
      return <WebUIMockup />
    case 'feishu':
      return <FeishuMockup />
    case 'desktop':
      return <DesktopMockup />
    case 'eval':
      return <EvalMockup />
  }
}

export function SviorPreviewGallery() {
  const [activeId, setActiveId] = useState<ShowcaseTab['id']>('webui')
  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeId) ?? SHOWCASE_TABS[0]

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
      <div className="flex flex-wrap gap-1.5 border-b border-[var(--border)] pb-4">
        {SHOWCASE_TABS.map((tab) => {
          const isSelected = tab.id === activeTab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={[
                'cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                isSelected
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]',
              ].join(' ')}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="mt-4 space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[var(--fg)]">{activeTab.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
              {activeTab.caption}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10px] text-[var(--fg-muted)]">
            交互示意图 · 支持实机截图一键替换
          </span>
        </div>

        <TabVisual key={activeTab.id} tab={activeTab} />

        <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs text-[var(--fg-secondary)]">
          {activeTab.highlights.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
