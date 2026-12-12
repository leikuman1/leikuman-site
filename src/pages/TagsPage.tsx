import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Hash, X } from 'lucide-react'
import { ArticleRow } from '../components/ArticleRow'
import { useDraftMode } from '../hooks/useDraftMode'
import { usePageTitle } from '../hooks/usePageTitle'
import { getTags } from '../lib/posts'

export function TagsPage() {
  const { tag: rawTag } = useParams<{ tag?: string }>()
  const activeTag = rawTag ? decodeURIComponent(rawTag) : null
  const navigate = useNavigate()
  const { visiblePosts } = useDraftMode()

  usePageTitle(activeTag ? `标签：#${activeTag}` : '标签索引', '按技术标签浏览全部文章。')

  const tags = useMemo(() => getTags(visiblePosts), [visiblePosts])

  const filteredPosts = useMemo(() => {
    if (!activeTag) return visiblePosts
    return visiblePosts.filter((p) => p.tags.includes(activeTag))
  }, [visiblePosts, activeTag])

  const selectTag = (tag: string | null) => {
    if (!tag || tag === activeTag) {
      navigate('/tags')
    } else {
      navigate(`/tags/${encodeURIComponent(tag)}`)
    }
  }

  return (
    <div className="mx-auto max-w-[56rem] px-4 py-12 sm:px-6 sm:py-16">
      <header className="animate-editorial-header border-b border-[var(--border)] pb-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          Topics & Tags
        </div>
        <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)]">
            {activeTag ? `#${activeTag}` : '标签'}
          </h1>
          <span className="font-mono text-xs tabular-nums text-[var(--fg-muted)]">
            {tags.length} 个标签 · {filteredPosts.length} 篇文章
          </span>
        </div>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--fg-secondary)]">
          {activeTag
            ? `展示包含「#${activeTag}」标签的全部文章，再次点击可取消筛选。`
            : '按主题维度整理的标签索引，点击任意标签即可过滤对应文章。'}
        </p>

        {/* Structured Tag Directory */}
        {tags.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((item) => {
              const isSelected = activeTag === item.name
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => selectTag(item.name)}
                  className={[
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-all duration-200',
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]',
                  ].join(' ')}
                >
                  <Hash className="h-3 w-3 opacity-70" />
                  <span>{item.name}</span>
                  <span
                    className={[
                      'rounded px-1.5 py-0.2 text-[10px] tabular-nums',
                      isSelected
                        ? 'bg-white/15 text-[var(--accent-fg)] dark:bg-black/15'
                        : 'bg-[var(--bg-subtle)] text-[var(--fg-muted)]',
                    ].join(' ')}
                  >
                    {item.count}
                  </span>
                </button>
              )
            })}

            {activeTag ? (
              <Link
                to="/tags"
                className="inline-flex items-center gap-1 rounded-md border border-transparent px-2 py-1.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                <X className="h-3.5 w-3.5" />
                清除标签
              </Link>
            ) : null}
          </div>
        ) : null}
      </header>

      <section className="mt-4">
        {filteredPosts.length === 0 ? (
          <div className="animate-stagger-item mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-6 py-12 text-center text-sm text-[var(--fg-muted)]">
            没有找到包含该标签的文章。
          </div>
        ) : (
          <div key={activeTag ?? 'ALL'}>
            {filteredPosts.map((post, idx) => (
              <ArticleRow key={post.slug} post={post} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
