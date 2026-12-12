import { useMemo, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useDraftMode } from '../hooks/useDraftMode'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatShortDate, getArchiveByYear, getCategories } from '../lib/posts'

export function ArchivePage() {
  usePageTitle('时间线归档', '按年份时间线回溯全部博客文章。')

  const { visiblePosts } = useDraftMode()
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL')

  const categories = useMemo(() => getCategories(visiblePosts), [visiblePosts])

  const effectiveCategory =
    selectedCategory === 'ALL' || categories.some((c) => c.name === selectedCategory)
      ? selectedCategory
      : 'ALL'

  const filteredPosts = useMemo(
    () =>
      effectiveCategory === 'ALL'
        ? visiblePosts
        : visiblePosts.filter((p) => p.category === effectiveCategory),
    [visiblePosts, effectiveCategory],
  )

  const archiveGroups = useMemo(() => getArchiveByYear(filteredPosts), [filteredPosts])

  let globalRowIndex = 0

  return (
    <div className="mx-auto max-w-[56rem] px-4 py-12 sm:px-6 sm:py-16">
      <header className="animate-editorial-header border-b border-[var(--border)] pb-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          Timeline Archive
        </div>
        <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)]">归档</h1>
          <span className="font-mono text-xs tabular-nums text-[var(--fg-muted)]">
            共 {filteredPosts.length} 篇记录
          </span>
        </div>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--fg-secondary)]">
          按时间脉络排列的全部文章索引，支持按分类快速收敛时间线。
        </p>

        {categories.length > 1 ? (
          <div className="mt-5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={[
                'cursor-pointer rounded-md px-2.5 py-1 text-xs transition-all duration-200',
                effectiveCategory === 'ALL'
                  ? 'bg-[var(--accent)] font-medium text-[var(--accent-fg)]'
                  : 'border border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]',
              ].join(' ')}
            >
              全部
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={[
                  'cursor-pointer rounded-md px-2.5 py-1 text-xs transition-all duration-200',
                  effectiveCategory === cat.name
                    ? 'bg-[var(--accent)] font-medium text-[var(--accent-fg)]'
                    : 'border border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]',
                ].join(' ')}
              >
                {cat.name}{' '}
                <span className="ml-0.5 font-mono text-[10.5px] opacity-70">{cat.count}</span>
              </button>
            ))}
          </div>
        ) : null}
      </header>

      {archiveGroups.length === 0 ? (
        <div className="animate-stagger-item mt-10 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-6 py-14 text-center text-sm text-[var(--fg-muted)]">
          暂无可归档的文章。
        </div>
      ) : (
        <div key={effectiveCategory} className="mt-10 space-y-12">
          {archiveGroups.map((group) => (
            <section key={group.year} className="grid gap-4 sm:grid-cols-[6rem_1fr] sm:gap-8">
              <div className="animate-editorial-header sm:sticky sm:top-24 sm:self-start">
                <h2 className="font-mono text-2xl font-bold tracking-tight tabular-nums text-[var(--fg)]">
                  {group.year}
                </h2>
                <div className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--fg-muted)]">
                  {group.posts.length} 篇
                </div>
              </div>

              <ol className="relative border-l border-[var(--border)] pl-5 sm:pl-7">
                {group.posts.map((post) => {
                  const rowIdx = globalRowIndex++
                  return (
                    <li
                      key={post.slug}
                      style={{ '--stagger': Math.min(rowIdx, 12) } as CSSProperties}
                      className="animate-stagger-item group relative pb-5 last:pb-0"
                    >
                      <span className="absolute top-3 -left-[1.55rem] h-2 w-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] transition-all duration-200 group-hover:scale-125 group-hover:border-[var(--fg)] group-hover:bg-[var(--fg)] sm:-left-[2.05rem]" />
                      <Link
                        to={`/blog/${post.slug}`}
                        className="-mx-3 flex flex-col gap-1 rounded-lg px-3 py-1.5 transition-colors duration-200 hover:bg-[var(--bg-subtle)]/75 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs tabular-nums text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg-secondary)]">
                              {formatShortDate(post.date)}
                            </span>
                            <span className="text-[0.96rem] font-medium text-[var(--fg)]">
                              <span className="editorial-underline">{post.title}</span>
                            </span>
                            {post.status === 'draft' ? (
                              <span className="rounded border border-[var(--draft-border)] bg-[var(--draft-soft)] px-1.5 py-0.2 font-mono text-[10px] text-[var(--draft)]">
                                DRAFT
                              </span>
                            ) : null}
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
                            <span>{post.category}</span>
                            {post.series ? (
                              <>
                                <span>·</span>
                                <span className="text-[var(--fg-secondary)]">{post.series}</span>
                              </>
                            ) : null}
                            {post.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="opacity-75">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--fg-muted)]">
                          {post.readingMinutes} min
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
