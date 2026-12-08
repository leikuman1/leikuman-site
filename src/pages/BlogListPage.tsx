import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, Sparkles } from 'lucide-react'
import { ALL_POSTS, getAllTags } from '../lib/posts'

export function BlogListPage() {
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string>('ALL')
  const tags = useMemo(() => getAllTags(), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_POSTS.filter((post) => {
      if (activeTag !== 'ALL' && !post.tags.includes(activeTag)) return false
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [query, activeTag])

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="border-b border-[var(--border)] pb-8">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
          Engineering Blog
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--fg)]">
          工程博客与踩坑复盘
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)]">
          记录 Svior 等 AI Agent 系统在真实开发、部署与评测中的架构演进、排障实录与量化实验。
          新增文章只需向 <code className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs">src/content/posts/</code> 添加 Markdown 文件即可自动收录。
        </p>

        {/* Search & Tag Filter */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索标题、关键词或标签..."
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] py-2 pr-3 pl-9 text-xs text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--fg)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTag('ALL')}
              className={[
                'cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors',
                activeTag === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)] hover:text-[var(--fg)]',
              ].join(' ')}
            >
              全部 ({ALL_POSTS.length})
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={[
                  'cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors',
                  activeTag === tag
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)] hover:text-[var(--fg)]',
                ].join(' ')}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Post List */}
      <div className="mt-8 divide-y divide-[var(--border)]">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-10 text-center text-sm text-[var(--fg-muted)]">
            没有匹配的文章，换个关键词试试。
          </div>
        ) : (
          filtered.map((post) => (
            <article key={post.slug} className="group py-6 first:pt-2">
              <Link to={`/blog/${post.slug}`} className="block">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[var(--fg-muted)]">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>约 {post.readingMinutes} 分钟</span>
                  {post.project === 'svior' ? (
                    <span className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--fg-secondary)]">
                      <Sparkles className="h-2.5 w-2.5" />
                      Svior 专题
                    </span>
                  ) : null}
                  {post.status === 'draft' ? (
                    <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] text-amber-700 dark:text-amber-400">
                      大纲占位 · 待补充全文
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-2 text-lg font-semibold tracking-tight text-[var(--fg)] group-hover:underline">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {post.summary}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-secondary)] group-hover:text-[var(--fg)]">
                    阅读全文
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </article>
          ))
        )}
      </div>
    </div>
  )
}
