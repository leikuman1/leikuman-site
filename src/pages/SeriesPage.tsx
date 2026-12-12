import { useMemo, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, Clock } from 'lucide-react'
import { useDraftMode } from '../hooks/useDraftMode'
import { usePageTitle } from '../hooks/usePageTitle'
import { getSeriesList } from '../lib/posts'

export function SeriesPage() {
  usePageTitle('专栏', '按专题和章节结构整理的技术专栏列表。')

  const { visiblePosts } = useDraftMode()
  const seriesList = useMemo(() => getSeriesList(visiblePosts), [visiblePosts])

  return (
    <div className="mx-auto max-w-[56rem] px-4 py-12 sm:px-6 sm:py-16">
      <header className="animate-editorial-header border-b border-[var(--border)] pb-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          Series & Columns
        </div>
        <h1 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)]">专栏</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--fg-secondary)]">
          将围绕同一系统或工程主线的系列文章按阅读顺序编排，适合连续阅读与系统性复盘。
        </p>
      </header>

      {seriesList.length === 0 ? (
        <div className="animate-stagger-item mt-10 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-6 py-14 text-center text-sm text-[var(--fg-muted)]">
          暂无已收录的专栏。在文章 Frontmatter 中添加 <code className="font-mono">series</code>{' '}
          字段即可自动聚合。
        </div>
      ) : (
        <div className="mt-9 space-y-6">
          {seriesList.map((series, seriesIdx) => (
            <section
              key={series.slug}
              style={{ '--stagger': seriesIdx, '--stagger-base': '50ms' } as CSSProperties}
              className="animate-stagger-item editorial-card overflow-hidden rounded-xl"
            >
              <div className="border-b border-[var(--border)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--fg)]" />
                    <span className="font-medium text-[var(--fg-secondary)]">
                      {series.badge ?? '系列专栏'}
                    </span>
                    <span>·</span>
                    <span className="tabular-nums">{series.posts.length} 篇章节</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3 w-3" />约 {series.totalMinutes} 分钟
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--fg-muted)]">
                    更新于 {series.latestDate}
                  </span>
                </div>

                <Link
                  to={`/series/${series.slug}`}
                  className="group mt-3 inline-flex items-center gap-2"
                >
                  <h2 className="text-xl font-bold tracking-tight text-[var(--fg)]">
                    <span className="editorial-underline">{series.name}</span>
                  </h2>
                  <ArrowRight className="h-4 w-4 text-[var(--fg-muted)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--fg)]" />
                </Link>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {series.description}
                </p>
              </div>

              {/* Staggered Ordered Chapter Index */}
              <ol className="divide-y divide-[var(--border)] bg-[var(--bg-subtle)]/35">
                {series.posts.map((post, idx) => (
                  <li
                    key={post.slug}
                    style={
                      {
                        '--stagger': Math.min(idx + 1, 10),
                        '--stagger-base': `${seriesIdx * 80 + 70}ms`,
                      } as CSSProperties
                    }
                    className="animate-stagger-item"
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group flex items-baseline justify-between gap-4 px-6 py-3.5 transition-colors duration-200 hover:bg-[var(--bg-subtle)]"
                    >
                      <div className="flex min-w-0 items-baseline gap-3.5">
                        <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg)]">
                          {String(post.seriesOrder ?? idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate text-sm font-medium text-[var(--fg)]">
                          <span className="editorial-underline">{post.title}</span>
                        </span>
                        {post.status === 'draft' ? (
                          <span className="shrink-0 rounded border border-[var(--draft-border)] bg-[var(--draft-soft)] px-1.5 py-0.2 font-mono text-[10px] text-[var(--draft)]">
                            DRAFT
                          </span>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] tabular-nums text-[var(--fg-muted)]">
                        <span>{post.date}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)] group-hover:opacity-100" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>

              <div className="flex items-center justify-between border-t border-[var(--border)] px-6 py-3">
                <Link
                  to={`/blog/${series.posts[0].slug}`}
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg)]"
                >
                  <span className="editorial-underline">从第 01 篇开始阅读</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to={`/series/${series.slug}`}
                  className="font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                >
                  查看专栏详情
                </Link>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
