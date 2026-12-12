import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Pin } from 'lucide-react'
import type { BlogPost } from '../lib/posts'

interface ArticleRowProps {
  post: BlogPost
  index?: number
  showCategory?: boolean
  showSeries?: boolean
  compact?: boolean
}

export function ArticleRow({
  post,
  index = 0,
  showCategory = true,
  showSeries = true,
  compact = false,
}: ArticleRowProps) {
  const staggerStyle = {
    '--stagger': Math.min(index, 10),
  } as CSSProperties

  return (
    <article
      style={staggerStyle}
      className="animate-stagger-item group relative border-b border-[var(--border)] last:border-b-0"
    >
      <Link
        to={`/blog/${post.slug}`}
        className={[
          '-mx-3 block rounded-xl px-3 transition-colors duration-200 hover:bg-[var(--bg-subtle)]/75',
          compact ? 'py-4 sm:py-4.5' : 'py-5.5 sm:py-6.5',
        ].join(' ')}
      >
        <div className="grid gap-1.5 sm:grid-cols-[7.25rem_1fr] sm:gap-6">
          {/* Left date rail */}
          <div className="flex items-center gap-2 pt-0.5 font-mono text-xs tabular-nums text-[var(--fg-muted)] sm:flex-col sm:items-start sm:gap-1.5">
            <time dateTime={post.date} className="transition-colors group-hover:text-[var(--fg-secondary)]">
              {post.date}
            </time>
            <span className="sm:hidden">·</span>
            <span className="text-[11px] text-[var(--fg-muted)]/80">
              {post.readingMinutes} min
            </span>
          </div>

          {/* Right editorial body */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {post.pinned ? (
                <span className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--fg)]">
                  <Pin className="h-2.5 w-2.5" />
                  置顶
                </span>
              ) : null}

              {showCategory ? (
                <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                  {post.category}
                </span>
              ) : null}

              {showSeries && post.series ? (
                <>
                  {showCategory ? <span className="text-[var(--border-strong)]">/</span> : null}
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-secondary)]">
                    <span>{post.series}</span>
                    {post.seriesOrder !== undefined ? (
                      <span className="text-[var(--fg-muted)]">
                        #{String(post.seriesOrder).padStart(2, '0')}
                      </span>
                    ) : null}
                  </span>
                </>
              ) : null}

              {post.status === 'draft' ? (
                <span className="rounded border border-[var(--draft-border)] bg-[var(--draft-soft)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--draft)]">
                  DRAFT
                </span>
              ) : null}
            </div>

            <div className="mt-1.5 flex items-start justify-between gap-3">
              <h2
                className={[
                  'font-semibold tracking-tight text-[var(--fg)]',
                  compact ? 'text-[0.98rem] leading-snug' : 'text-[1.125rem] leading-snug sm:text-[1.18rem]',
                ].join(' ')}
              >
                <span className="editorial-underline">{post.title}</span>
              </h2>
              <ArrowUpRight className="mt-1 hidden h-4 w-4 shrink-0 text-[var(--fg-muted)] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)] group-hover:opacity-100 sm:block" />
            </div>

            {!compact && post.summary ? (
              <p className="mt-2 line-clamp-2 max-w-2xl text-[0.895rem] leading-relaxed text-[var(--fg-secondary)]">
                {post.summary}
              </p>
            ) : null}

            {post.tags.length > 0 ? (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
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
        </div>
      </Link>
    </article>
  )
}
