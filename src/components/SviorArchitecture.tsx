import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Cpu,
  Database,
  FileCode2,
  Layers,
  Laptop,
  MessageSquare,
  Monitor,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import { ARCH_NODES, type ArchNode } from '../data/svior'

const LAYER_META: {
  id: ArchNode['layer']
  label: string
  tag: string
}[] = [
  { id: 'client', label: '01 · 客户端与接入层', tag: 'Client & Channels' },
  { id: 'control', label: '02 · 服务控制与治理层', tag: 'API · EventBus · Governance' },
  { id: 'runtime', label: '03 · 高韧性运行时与编排', tag: 'Native ReAct · Context · Orchestrator' },
  { id: 'storage', label: '04 · 持久化与分层记忆', tag: 'SQLite WAL · FTS5' },
]

function NodeIcon({ id }: { id: string }) {
  switch (id) {
    case 'webui':
      return <Monitor className="h-4 w-4" />
    case 'desktop-edge':
      return <Laptop className="h-4 w-4" />
    case 'feishu':
      return <MessageSquare className="h-4 w-4" />
    case 'control-gov':
      return <ShieldCheck className="h-4 w-4" />
    case 'react-runtime':
      return <Cpu className="h-4 w-4" />
    case 'context-guard':
      return <Layers className="h-4 w-4" />
    case 'orchestrator':
      return <Workflow className="h-4 w-4" />
    default:
      return <Database className="h-4 w-4" />
  }
}

export function SviorArchitecture() {
  const [selectedId, setSelectedId] = useState<string>('react-runtime')
  const active = ARCH_NODES.find((n) => n.id === selectedId) ?? ARCH_NODES[0]

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Layered interactive topology */}
      <div className="space-y-3 lg:col-span-7">
        {LAYER_META.map((layer, layerIdx) => {
          const nodes = ARCH_NODES.filter((n) => n.layer === layer.id)
          return (
            <div key={layer.id} className="relative">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
                <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-[var(--fg-muted)]">
                  <span className="font-medium text-[var(--fg-secondary)]">{layer.label}</span>
                  <span className="hidden sm:inline">{layer.tag}</span>
                </div>

                <div
                  className={[
                    'grid gap-2.5',
                    nodes.length === 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : nodes.length === 1
                        ? 'grid-cols-1'
                        : 'grid-cols-1 sm:grid-cols-2',
                  ].join(' ')}
                >
                  {nodes.map((node) => {
                    const isSelected = node.id === active.id
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        className={[
                          'group flex cursor-pointer flex-col items-start rounded-lg border p-3 text-left transition-all',
                          isSelected
                            ? 'border-[var(--fg)] bg-[var(--bg)] shadow-xs ring-1 ring-[var(--fg)]/10'
                            : 'border-[var(--border)] bg-[var(--bg)]/80 hover:border-[var(--border-strong)] hover:bg-[var(--bg)]',
                        ].join(' ')}
                      >
                        <div className="mb-1.5 flex w-full items-center justify-between gap-2">
                          <span
                            className={[
                              'inline-flex h-7 w-7 items-center justify-center rounded-md border',
                              isSelected
                                ? 'border-[var(--fg)] bg-[var(--accent)] text-[var(--accent-fg)]'
                                : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)] group-hover:text-[var(--fg)]',
                            ].join(' ')}
                          >
                            <NodeIcon id={node.id} />
                          </span>
                          <span
                            className={[
                              'h-1.5 w-1.5 rounded-full transition-opacity',
                              isSelected ? 'bg-emerald-500 opacity-100' : 'bg-zinc-400 opacity-30',
                            ].join(' ')}
                          />
                        </div>
                        <div className="text-xs font-semibold text-[var(--fg)]">{node.title}</div>
                        <div className="mt-0.5 text-[11px] leading-snug text-[var(--fg-muted)]">
                          {node.subtitle}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {layerIdx < LAYER_META.length - 1 ? (
                <div className="flex justify-center py-1" aria-hidden="true">
                  <div className="h-3 w-px bg-[var(--border-strong)]" />
                </div>
              ) : null}
            </div>
          )
        })}
      </div>

      {/* Right: Inspector detail panel */}
      <aside className="lg:col-span-5">
        <div className="sticky top-20 flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-fg)]">
                  <NodeIcon id={active.id} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[var(--fg)]">{active.title}</div>
                  <div className="font-mono text-[11px] text-[var(--fg-muted)]">{active.subtitle}</div>
                </div>
              </div>
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                INSPECTOR
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--fg-secondary)]">{active.summary}</p>

            <div className="mt-4 space-y-3">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3">
                <div className="text-[11px] font-mono font-medium uppercase tracking-wider text-[var(--fg-muted)]">
                  解决的工程痛点
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {active.problem}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3">
                <div className="text-[11px] font-mono font-medium uppercase tracking-wider text-[var(--fg-muted)]">
                  核心实现方案
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {active.solution}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 text-[11px] font-mono uppercase tracking-wider text-[var(--fg-muted)]">
                关键指标 / 特性
              </div>
              <div className="flex flex-wrap gap-1.5">
                {active.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[11px] text-[var(--fg)]"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--fg-muted)]">
                <FileCode2 className="h-3.5 w-3.5" />
                源码入口
              </div>
              <div className="flex flex-wrap gap-1.5">
                {active.files.map((file) => (
                  <code
                    key={file}
                    className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]"
                  >
                    {file}
                  </code>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-4">
            <Link
              to={`/blog/${active.blogSlug}`}
              className="group flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--fg)] hover:bg-[var(--bg-elevated)]"
            >
              <span className="truncate pr-2">延伸阅读：{active.blogTitle}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </aside>
    </div>
  )
}
