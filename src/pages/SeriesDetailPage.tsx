import { useMemo, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Clock } from 'lucide-react'
import { useDraftMode } from '../hooks/useDraftMode'
import { usePageTitle } from '../hooks/usePageTitle'
import { getSeriesBySlug } from '../lib/posts'

export function SeriesDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { visiblePosts } = useDraftMode()

  const series = useMemo(
    () => (slug ? getSeriesBySlug(slug, visiblePosts) : undefined),
    [slug, visiblePosts],
  )

  usePageTitle(series ? `专栏：${series.name}` : '专栏不存在', series?.description)

  if (!series) {
    return (
      <div className="animate-editorial-header mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <div className="font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
          404 · Series Not Found
        </div>
        <h1 className="mt-3 text-2xl font-bold text-[var(--fg)]">专栏不存在或暂无可见章节</h1>
        <div className="mt-6 flex justify-center">
          <Link
            to="/series"
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)]"
          >
            返回专栏目录
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[56rem] px-4 py-12 sm:px-6 sm:py-16">
      <div className="animate-editorial-header">
        <Link
          to="/series"
          className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          返回专栏目录
        </Link>

        <header className="mt-6 border-b border-[var(--border)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--fg-muted)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--fg)]">
              <BookOpen className="h-3.5 w-3.5" />
              {series.badge ?? '专栏'}
            </span>
            <span>·</span>
            <span className="tabular-nums">{series.posts.length} 篇</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5" />共约 {series.totalMinutes} 分钟
            </span>
            <span>·</span>
            <span className="tabular-nums">最新 {series.latestDate}</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)]">
            {series.name}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)]">
            {series.description}
          </p>

          {series.posts[0] ? (
            <div className="mt-6">
              <Link
                to={`/blog/${series.posts[0].slug}`}
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
              >
                <span>开始顺序阅读</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          ) : null}
        </header>
      </div>

      <ol className="mt-4 divide-y divide-[var(--border)]">
        {series.posts.map((post, idx) => (
          <li
            key={post.slug}
            style={{ '--stagger': Math.min(idx, 10) } as CSSProperties}
            className="animate-stagger-item"
          >
            <Link
              to={`/blog/${post.slug}`}
              className="group -mx-3 grid gap-2 rounded-xl px-3 py-6 transition-colors duration-200 hover:bg-[var(--bg-subtle)]/75 sm:grid-cols-[4.5rem_1fr] sm:gap-5"
            >
              <div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1">
                <span className="font-mono text-lg font-semibold tabular-nums text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg)]">
                  {String(post.seriesOrder ?? idx + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[var(--fg-muted)]">
                  {post.readingMinutes} min
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
                  <time dateTime={post.date}>{post.date}</time>
                  <span>·</span>
                  <span>{post.category}</span>
                  {post.status === 'draft' ? (
                    <span className="rounded border border-[var(--draft-border)] bg-[var(--draft-soft)] px-1.5 py-0.2 text-[10px] text-[var(--draft)]">
                      DRAFT
                    </span>
                  ) : null}
                </div>

                <div className="mt-1.5 flex items-start justify-between gap-3">
                  <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                    <span className="editorial-underline">{post.title}</span>
                  </h2>
                  <ArrowUpRight className="mt-1 hidden h-4 w-4 shrink-0 text-[var(--fg-muted)] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)] group-hover:opacity-100 sm:block" />
                </div>

                {post.summary ? (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {post.summary}
                  </p>
                ) : null}

                {post.tags.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[var(--border)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--fg-muted)] transition-colors group-hover:border-[var(--border-strong)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
