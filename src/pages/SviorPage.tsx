import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bug,
  CheckCircle2,
  FileCode2,
  Github,
  Layers,
} from 'lucide-react'
import { SviorArchitecture } from '../components/SviorArchitecture'
import { SviorPreviewGallery } from '../components/SviorPreviewGallery'
import { BUG_LOGS, ENGINEERING_HIGHLIGHTS, SVIOR_META } from '../data/svior'

const MILESTONES = [
  { phase: 'Phase 24–25', title: '静态 System 前缀、四层记忆与三档权限瘦身' },
  { phase: 'Phase 26–27', title: '飞书官方长连接通道、Card 2.0 审批与统一 ToolRegistry / MCP' },
  { phase: 'Phase 28–29', title: 'Rust/Tauri 本机边缘节点、waiting_node 续跑与 Context Guard 抗锚定' },
  { phase: 'Phase 30–34', title: '黑白原生 WebUI、思考链胶囊、WAL 128K 前缀压缩与 Tailscale WSS 直连' },
  { phase: 'Phase 36–37', title: 'SOUL.md 人格引擎、飞书双端多会话同步、首屏加速与 Prompt vs Schema 消融' },
  { phase: 'Phase 40', title: '移除 LangChain / Deep Agents，切换官方 OpenAI SDK 原生 ReAct 循环' },
]

export function SviorPage() {
  return (
    <div>
      {/* Header Banner */}
      <section className="bg-grid-subtle border-b border-[var(--border)]">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回个人主页
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              Flagship Project · Phase 40
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]">
              Python · TypeScript · React · Rust / Tauri
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
            {SVIOR_META.name}
            <span className="mt-1 block text-lg font-medium text-[var(--fg-secondary)] sm:mt-0 sm:ml-3 sm:inline sm:text-2xl">
              个人智能体中枢
            </span>
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--fg-secondary)] sm:text-base">
            {SVIOR_META.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#architecture"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
            >
              <Layers className="h-4 w-4" />
              交互式系统架构
            </a>
            <a
              href="#bug-log"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <Bug className="h-4 w-4" />
              真实踩坑记录
            </a>
            <a
              href={SVIOR_META.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Github className="h-4 w-4" />
              svior
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SVIOR_META.desktopRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Github className="h-4 w-4" />
              svior-desktop
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Key Quantitative Metrics */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SVIOR_META.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
              >
                <div className="font-mono text-xl font-bold tracking-tight text-[var(--fg)] tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--fg-secondary)]">
                  {stat.label}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-[var(--fg-muted)]">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1: Interactive Architecture */}
      <section id="architecture" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-16 sm:px-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              01 · System Architecture
            </div>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
              交互式系统架构图
            </h2>
          </div>
          <p className="text-xs text-[var(--fg-muted)]">
            点击左侧任意模块，查看设计取舍、源码入口与对应踩坑文章
          </p>
        </div>

        <SviorArchitecture />
      </section>

      {/* Section 2: Product & Evidence Preview */}
      <section id="preview" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-18 sm:px-6">
        <div className="mb-6">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
            02 · Interface &amp; Evidence
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
            多端体验与实测数据视图
          </h2>
        </div>

        <SviorPreviewGallery />
      </section>

      {/* Section 3: Core Engineering Highlights (Bento Grid) */}
      <section id="highlights" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-18 sm:px-6">
        <div className="mb-6">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
            03 · Engineering Deep Dives
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
            核心工程亮点（痛点 → 设计 → 结果）
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ENGINEERING_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="surface-card surface-card-hover flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[var(--fg-muted)]">
                    {item.category}
                  </span>
                  <span className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg)]">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-semibold tracking-tight text-[var(--fg)]">
                  {item.title}
                </h3>

                <dl className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
                  <div>
                    <dt className="inline font-semibold text-[var(--fg)]">痛点：</dt>
                    <dd className="inline text-[var(--fg-secondary)]">{item.pain}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[var(--fg)]">设计：</dt>
                    <dd className="inline text-[var(--fg-secondary)]">{item.design}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-emerald-700 dark:text-emerald-400">
                      结果：
                    </dt>
                    <dd className="inline text-[var(--fg-secondary)]">{item.result}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-muted)]">
                  <FileCode2 className="h-3.5 w-3.5" />
                  {item.sourceHint}
                </span>
                <Link
                  to={`/blog/${item.blogSlug}`}
                  className="inline-flex items-center gap-1 font-medium text-[var(--fg)] hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  关联博文
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 4: Real Production Bug Logs */}
      <section id="bug-log" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-18 sm:px-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              04 · Production Postmortems
            </div>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
              真实开发踩坑与排障实录
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]"
          >
            前往博客查看全部复盘
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
          {BUG_LOGS.map((bug) => (
            <div
              key={bug.id}
              className="flex flex-col gap-4 p-5 transition-colors hover:bg-[var(--bg-subtle)] lg:flex-row lg:items-start lg:justify-between"
            >
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[var(--accent)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-fg)]">
                    {bug.id}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--fg-muted)]">{bug.phase}</span>
                  <h3 className="text-sm font-semibold text-[var(--fg)]">{bug.title}</h3>
                </div>

                <div className="grid gap-2 text-xs leading-relaxed text-[var(--fg-secondary)] sm:grid-cols-3">
                  <div>
                    <span className="font-medium text-[var(--fg)]">现象：</span>
                    {bug.symptom}
                  </div>
                  <div>
                    <span className="font-medium text-[var(--fg)]">根因：</span>
                    {bug.rootCause}
                  </div>
                  <div>
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">
                      修复：
                    </span>
                    {bug.fix}
                  </div>
                </div>
              </div>

              <Link
                to={`/blog/${bug.blogSlug}`}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
              >
                阅读复盘
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Evolution Timeline */}
      <section className="mx-auto max-w-5xl px-4 pt-18 sm:px-6">
        <div className="mb-6">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
            05 · Engineering Evolution
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
            架构演进里程碑（Phase 24 → Phase 40）
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MILESTONES.map((m) => (
            <div
              key={m.phase}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--fg)]">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                {m.phase}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">{m.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
