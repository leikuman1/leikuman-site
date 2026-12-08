import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cpu,
  Github,
  Layers,
  Lock,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { OTHER_PROJECTS, PROFILE } from '../data/profile'
import { SVIOR_META } from '../data/svior'
import { ALL_POSTS } from '../lib/posts'

export function HomePage() {
  const featuredPosts = ALL_POSTS.slice(0, 4)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-grid-subtle border-b border-[var(--border)]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-22">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--fg-secondary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{PROFILE.role}</span>
            <span className="text-[var(--fg-muted)]">·</span>
            <span className="font-mono text-[11px] text-[var(--fg-muted)]">
              Open to AI Agent Full-Stack Opportunities
            </span>
          </div>

          <h1 className="mt-6 max-w-3xl text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl sm:leading-[1.15]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--fg-secondary)] sm:text-base">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/projects/svior"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
            >
              <Sparkles className="h-4 w-4" />
              查看旗舰项目 Svior
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <BookOpen className="h-4 w-4" />
              工程踩坑博客
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Github className="h-4 w-4" />
              @{PROFILE.handle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* 3 Focus Pillars */}
          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {PROFILE.focusAreas.map((area, idx) => (
              <div
                key={area.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/90 p-4 backdrop-blur-xs"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--fg-muted)]">
                  <span>0{idx + 1}</span>
                  {idx === 0 ? (
                    <Cpu className="h-3.5 w-3.5" />
                  ) : idx === 1 ? (
                    <Layers className="h-3.5 w-3.5" />
                  ) : (
                    <Terminal className="h-3.5 w-3.5" />
                  )}
                </div>
                <div className="mt-2 text-sm font-semibold text-[var(--fg)]">{area.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Project: Svior */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              Flagship Project
            </div>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
              代表作品 · Svior 个人智能体中枢
            </h2>
          </div>
          <Link
            to="/projects/svior"
            className="hidden items-center gap-1 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] sm:inline-flex"
          >
            进入全景架构页
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="surface-card surface-card-hover overflow-hidden rounded-2xl">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] font-mono text-base font-bold text-[var(--accent-fg)]">
                  S
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold tracking-tight text-[var(--fg)]">
                      {SVIOR_META.name}
                    </h3>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                      Phase 40 · Active
                    </span>
                  </div>
                  <div className="text-xs text-[var(--fg-muted)]">{SVIOR_META.subtitle}</div>
                </div>
              </div>

              <Link
                to="/projects/svior"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
              >
                深度解析与架构图
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--fg-secondary)]">
              {SVIOR_META.tagline}
            </p>

            {/* 4 Quantified Stats */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SVIOR_META.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
                >
                  <div className="font-mono text-lg font-bold tracking-tight text-[var(--fg)] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[var(--fg-secondary)]">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-[var(--fg-muted)]">
                    {stat.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--bg-subtle)] px-6 py-3.5 text-xs sm:px-8">
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[var(--fg-secondary)]">
              {['Python / FastAPI', 'OpenAI SDK ReAct', 'SQLite WAL', 'React / TS', 'Rust / Tauri v2', 'Tailscale WSS', 'Feishu WS'].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
            <div className="flex items-center gap-4 text-[var(--fg-secondary)]">
              <a
                href={SVIOR_META.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--fg)]"
              >
                svior
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={SVIOR_META.desktopRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--fg)]"
              >
                svior-desktop
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Engineering Blog */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              Engineering Notes
            </div>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
              踩坑实录与架构复盘
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]"
          >
            全部 {ALL_POSTS.length} 篇
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="surface-card surface-card-hover group flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
                  <span>{post.date}</span>
                  <div className="flex items-center gap-1.5">
                    {post.status === 'draft' ? (
                      <span className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px]">
                        大纲占位
                      </span>
                    ) : null}
                    <span>{post.readingMinutes} min</span>
                  </div>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold leading-snug text-[var(--fg)] group-hover:underline">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {post.summary}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Other Agent Projects & Tech Stack */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6">
        <div className="mb-5">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
            Selected Repositories
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
            更多 AI Agent 实践项目
          </h2>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {OTHER_PROJECTS.map((proj) => (
            <a
              key={proj.name}
              href={proj.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="surface-card surface-card-hover group flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--fg)]">{proj.name}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--fg-muted)]">
                    {proj.visibility === 'private' ? <Lock className="h-3 w-3" /> : null}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--fg-secondary)]">
                  {proj.tagline}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {proj.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {proj.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        {/* Tech Stack Strip */}
        <div className="mt-12 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
            Core Technical Stack
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {PROFILE.techStack.map((item) => (
              <span
                key={item}
                className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--fg-secondary)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
