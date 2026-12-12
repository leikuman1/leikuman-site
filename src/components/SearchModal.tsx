import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Calendar, FileText, Hash, Search, X } from 'lucide-react'
import { useDraftMode } from '../hooks/useDraftMode'
import { extractMatchSnippet, type BlogPost } from '../lib/posts'

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

interface SearchHit {
  post: BlogPost
  snippet: string | null
  score: number
}

const QUICK_LINKS = [
  { to: '/series', label: '专栏目录', hint: '按专题顺读系列文章', icon: BookOpen },
  { to: '/archive', label: '时间线归档', hint: '按年份回溯全部记录', icon: Calendar },
  { to: '/tags', label: '标签索引', hint: '按技术主题交叉检索', icon: Hash },
] as const

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { visiblePosts } = useDraftMode()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return visiblePosts.slice(0, 6).map((post) => ({
        post,
        snippet: post.summary || null,
        score: 0,
      }))
    }

    const results: SearchHit[] = []
    for (const post of visiblePosts) {
      let score = 0
      if (post.title.toLowerCase().includes(q)) score += 10
      if (post.tags.some((t) => t.toLowerCase().includes(q))) score += 7
      if (post.category.toLowerCase().includes(q)) score += 6
      if (post.series?.toLowerCase().includes(q)) score += 6
      if (post.summary.toLowerCase().includes(q)) score += 5
      if (post.projectName?.toLowerCase().includes(q)) score += 4

      const summaryMatches = post.summary.toLowerCase().includes(q)
      const bodySnippet = extractMatchSnippet(post.plainText, q)
      if (bodySnippet) score += 2

      if (score > 0) {
        results.push({
          post,
          snippet: summaryMatches ? post.summary : (bodySnippet ?? (post.summary || null)),
          score,
        })
      }
    }

    return results.sort(
      (a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date),
    )
  }, [query, visiblePosts])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
      return
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 10)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  if (!open) return null

  const selectPost = (slug: string) => {
    onClose()
    navigate(`/blog/${slug}`)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (hits.length > 0) {
        setActiveIndex((prev) => (prev + 1) % hits.length)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (hits.length > 0) {
        setActiveIndex((prev) => (prev - 1 + hits.length) % hits.length)
      }
    } else if (e.key === 'Enter') {
      const target = hits[activeIndex]
      if (target) {
        e.preventDefault()
        selectPost(target.post.slug)
      }
    }
  }

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[11vh] backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-label="站内搜索"
    >
      <div className="animate-modal-panel w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文章标题、标签、专栏或正文内容..."
            className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="清空搜索"
              className="cursor-pointer rounded p-1 text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
          <kbd className="hidden rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] sm:inline-block">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto p-2">
          <div className="px-2.5 pt-1.5 pb-1 font-mono text-[10.5px] uppercase tracking-wider text-[var(--fg-muted)]">
            {query.trim() ? `匹配结果 (${hits.length})` : '最近更新'}
          </div>

          {hits.length === 0 ? (
            <div className="px-3 py-10 text-center text-sm text-[var(--fg-muted)]">
              没有找到与「{query.trim()}」相关的文章。
            </div>
          ) : (
            <ul className="space-y-0.5">
              {hits.map((hit, idx) => {
                const isActive = idx === activeIndex
                return (
                  <li key={hit.post.slug}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => selectPost(hit.post.slug)}
                      className={[
                        'flex w-full cursor-pointer items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                        isActive ? 'bg-[var(--bg-subtle)]' : 'hover:bg-[var(--bg-subtle)]/70',
                      ].join(' ')}
                    >
                      <FileText
                        className={[
                          'mt-0.5 h-4 w-4 shrink-0 transition-colors',
                          isActive ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]',
                        ].join(' ')}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-sm font-medium text-[var(--fg)]">
                            {hit.post.title}
                          </span>
                          {hit.post.status === 'draft' ? (
                            <span className="rounded border border-[var(--draft-border)] bg-[var(--draft-soft)] px-1 py-0.2 font-mono text-[9.5px] text-[var(--draft)]">
                              DRAFT
                            </span>
                          ) : null}
                        </div>
                        {hit.snippet ? (
                          <p className="mt-0.5 line-clamp-1 text-xs text-[var(--fg-muted)]">
                            {hit.snippet}
                          </p>
                        ) : null}
                        <div className="mt-1 flex items-center gap-2 font-mono text-[10.5px] text-[var(--fg-muted)]">
                          <span>{hit.post.date}</span>
                          <span>·</span>
                          <span>{hit.post.category}</span>
                          {hit.post.series ? (
                            <>
                              <span>·</span>
                              <span className="text-[var(--fg-secondary)]">{hit.post.series}</span>
                            </>
                          ) : null}
                        </div>
                      </div>
                      {isActive ? (
                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--fg)]" />
                      ) : null}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {!query.trim() ? (
            <div className="mt-2 border-t border-[var(--border)] pt-2">
              <div className="px-2.5 pt-1 pb-1 font-mono text-[10.5px] uppercase tracking-wider text-[var(--fg-muted)]">
                快捷导航
              </div>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                {QUICK_LINKS.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => {
                        onClose()
                        navigate(item.to)
                      }}
                      className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[var(--fg)]">{item.label}</div>
                        <div className="truncate text-[10.5px] text-[var(--fg-muted)]">
                          {item.hint}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer keyboard hints */}
        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-2 font-mono text-[10.5px] text-[var(--fg-muted)]">
          <div className="flex items-center gap-3">
            <span>↑↓ 切换</span>
            <span>↵ 打开</span>
            <span>ESC 关闭</span>
          </div>
          <span>全文检索 · {visiblePosts.length} 篇</span>
        </div>
      </div>
    </div>
  )
}
