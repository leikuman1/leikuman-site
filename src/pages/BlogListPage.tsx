import { useMemo, useState, type CSSProperties } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, BookOpen, Eye, Search, X } from 'lucide-react'
import { ArticleRow } from '../components/ArticleRow'
import { SITE } from '../data/profile'
import { useDraftMode } from '../hooks/useDraftMode'
import { usePageTitle } from '../hooks/usePageTitle'
import { getCategories, getSeriesList, getTags } from '../lib/posts'

type StatusFilter = 'all' | 'published' | 'draft'

export function BlogListPage() {
  usePageTitle(undefined, SITE.description)

  const { visiblePosts, canPreviewDrafts, showDrafts, setShowDrafts, draftCount } = useDraftMode()
  const [searchParams, setSearchParams] = useSearchParams()

  const activeCategory = searchParams.get('category') || 'ALL'
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [query, setQuery] = useState('')

  const categories = useMemo(() => getCategories(visiblePosts), [visiblePosts])
  const seriesList = useMemo(() => getSeriesList(visiblePosts), [visiblePosts])
  const tags = useMemo(() => getTags(visiblePosts), [visiblePosts])

  const effectiveCategory =
    activeCategory === 'ALL' || categories.some((c) => c.name === activeCategory)
      ? activeCategory
      : 'ALL'

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase()
    const matched = visiblePosts.filter((post) => {
      if (effectiveCategory !== 'ALL' && post.category !== effectiveCategory) return false
      if (showDrafts && statusFilter !== 'all' && post.status !== statusFilter) return false
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        (post.series?.toLowerCase().includes(q) ?? false) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        (post.projectName?.toLowerCase().includes(q) ?? false)
      )
    })

    if (!q && effectiveCategory === 'ALL') {
      return [...matched].sort((a, b) => Number(b.pinned) - Number(a.pinned))
    }
    return matched
  }, [visiblePosts, effectiveCategory, showDrafts, statusFilter, query])

  const handleCategoryChange = (cat: string) => {
    const next = new URLSearchParams(searchParams)
    if (cat === 'ALL') {
      next.delete('category')
    } else {
      next.set('category', cat)
    }
    setSearchParams(next, { replace: true })
  }

  const resetFilters = () => {
    setQuery('')
    setStatusFilter('all')
    handleCategoryChange('ALL')
  }

  const hasActiveFilter =
    query.trim().length > 0 ||
    effectiveCategory !== 'ALL' ||
    (showDrafts && statusFilter !== 'all')

  const listAnimationKey = `${effectiveCategory}|${statusFilter}|${showDrafts}`

  return (
    <div className="mx-auto max-w-[56rem] px-4 py-12 sm:px-6 sm:py-16">
      {/* Editorial Masthead */}
      <header className="animate-editorial-header border-b border-[var(--border)] pb-9">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--fg)]" />
          <span>Engineering Journal</span>
        </div>

        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[2.15rem]">
              {SITE.handle} 的技术写作
            </h1>
            <p className="mt-2.5 max-w-xl text-[0.94rem] leading-relaxed text-[var(--fg-secondary)]">
              {SITE.tagline}
            </p>
          </div>

          <dl className="flex shrink-0 items-center gap-5 font-mono text-xs tabular-nums text-[var(--fg-muted)]">
            <div>
              <dt className="sr-only">文章数</dt>
              <dd>
                <span className="font-semibold text-[var(--fg)]">{visiblePosts.length}</span> 篇
              </dd>
            </div>
            <div>
              <dt className="sr-only">专栏数</dt>
              <dd>
                <span className="font-semibold text-[var(--fg)]">{seriesList.length}</span> 专栏
              </dd>
            </div>
            <div>
              <dt className="sr-only">标签数</dt>
              <dd>
                <span className="font-semibold text-[var(--fg)]">{tags.length}</span> 标签
              </dd>
            </div>
          </dl>
        </div>

        {/* Active Series Spotlight */}
        {seriesList.length > 0 ? (
          <div
            className={[
              'mt-7 grid gap-3',
              seriesList.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1',
            ].join(' ')}
          >
            {seriesList.slice(0, 2).map((series, idx) => (
              <Link
                key={series.slug}
                to={`/series/${series.slug}`}
                style={{ '--stagger': idx, '--stagger-base': '60ms' } as CSSProperties}
                className="animate-stagger-item editorial-card group flex items-start justify-between gap-4 rounded-xl p-4 hover:-translate-y-[1px]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10.5px] text-[var(--fg-muted)]">
                    <BookOpen className="h-3 w-3 text-[var(--fg)]" />
                    <span className="uppercase tracking-wider text-[var(--fg-secondary)]">
                      {series.badge ?? '专栏'}
                    </span>
                    <span>·</span>
                    <span className="tabular-nums">{series.posts.length} 篇</span>
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[var(--fg)]">
                    <span className="editorial-underline">{series.name}</span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-[var(--fg-muted)]">
                    {series.description}
                  </p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--fg)]" />
              </Link>
            ))}
          </div>
        ) : null}
      </header>

      {/* Filter Toolbar */}
      <section aria-label="文章筛选" className="mt-7 space-y-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleCategoryChange('ALL')}
              className={[
                'cursor-pointer rounded-md px-2.5 py-1 text-xs transition-all duration-200',
                effectiveCategory === 'ALL'
                  ? 'bg-[var(--accent)] font-medium text-[var(--accent-fg)]'
                  : 'border border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]',
              ].join(' ')}
            >
              全部{' '}
              <span className="ml-0.5 font-mono text-[10.5px] opacity-75">
                {visiblePosts.length}
              </span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => handleCategoryChange(cat.name)}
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

          {/* Inline Search & Optional Status Filter */}
          <div className="flex items-center gap-2">
            {showDrafts && draftCount > 0 ? (
              <div
                role="group"
                aria-label="发布状态筛选"
                className="inline-flex rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5 font-mono text-[11px]"
              >
                {(
                  [
                    ['all', '全部'],
                    ['published', '已发'],
                    ['draft', '草稿'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setStatusFilter(key)}
                    className={[
                      'cursor-pointer rounded px-2 py-0.5 transition-colors',
                      statusFilter === key
                        ? 'bg-[var(--bg-card)] font-medium text-[var(--fg)] shadow-2xs'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]',
                    ].join(' ')}
                  >
                    {label}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="relative w-full sm:w-52">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--fg-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="筛选当前列表..."
                className="w-full rounded-md border border-[var(--border)] bg-[var(--bg-card)] py-1.5 pr-7 pl-8 text-xs text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--fg)] focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="清除关键词"
                  className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Article Stream */}
      <section aria-label="文章列表" className="mt-4">
        {visiblePosts.length === 0 ? (
          <div className="animate-stagger-item mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-6 py-14 text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
              No Published Entries Yet
            </div>
            <p className="mt-2.5 text-sm text-[var(--fg-secondary)]">
              第一批正式文章正在整理打磨中，稍后发布。
            </p>
            {canPreviewDrafts && draftCount > 0 ? (
              <button
                type="button"
                onClick={() => setShowDrafts(true)}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--draft-border)] bg-[var(--draft-soft)] px-3.5 py-1.5 font-mono text-xs text-[var(--draft)] transition-opacity hover:opacity-85"
              >
                <Eye className="h-3.5 w-3.5" />
                开启草稿预览（{draftCount} 篇草稿）
              </button>
            ) : null}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="animate-stagger-item mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-6 py-12 text-center">
            <p className="text-sm text-[var(--fg-secondary)]">当前筛选条件下没有匹配的文章。</p>
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 cursor-pointer rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
              >
                重置全部筛选
              </button>
            ) : null}
          </div>
        ) : (
          <div key={listAnimationKey} className="mt-2 border-t border-[var(--border)]">
            {filteredPosts.map((post, idx) => (
              <ArticleRow key={post.slug} post={post} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
