import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Clock,
  FileText,
  Hash,
  Layers,
  List,
} from 'lucide-react'
import { CodeBlock } from '../components/CodeBlock'
import { useDraftMode } from '../hooks/useDraftMode'
import { usePageTitle } from '../hooks/usePageTitle'
import {
  createHeadingSlugger,
  getAdjacentPosts,
  getPostBySlug,
  getRelatedPosts,
  getSeriesBySlug,
} from '../lib/posts'

function flattenText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(flattenText).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    const props = (node as { props?: { children?: ReactNode } }).props
    return flattenText(props?.children)
  }
  return ''
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { visiblePosts, showDrafts } = useDraftMode()

  const post = useMemo(
    () => (slug ? getPostBySlug(slug, showDrafts) : undefined),
    [slug, showDrafts],
  )

  const series = useMemo(
    () => (post?.seriesSlug ? getSeriesBySlug(post.seriesSlug, visiblePosts) : undefined),
    [post, visiblePosts],
  )

  const adjacent = useMemo(
    () => (post ? getAdjacentPosts(post, visiblePosts) : { scope: 'timeline' as const }),
    [post, visiblePosts],
  )

  const relatedPosts = useMemo(
    () => (post ? getRelatedPosts(post, visiblePosts, 3) : []),
    [post, visiblePosts],
  )

  usePageTitle(post?.title ?? '文章不存在', post?.summary)

  const [progress, setProgress] = useState(0)
  const [activeHeadingId, setActiveHeadingId] = useState<string>('')
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [mobileTocOpen, setMobileTocOpen] = useState(false)
  const [seriesOpen, setSeriesOpen] = useState(false)

  const tocNavRef = useRef<HTMLElement>(null)
  const [tocRail, setTocRail] = useState<{ top: number; height: number; visible: boolean }>({
    top: 0,
    height: 0,
    visible: false,
  })

  useEffect(() => {
    setMobileTocOpen(false)
    setSeriesOpen(false)
    setActiveHeadingId(post?.headings[0]?.id ?? '')
  }, [post?.slug])

  useEffect(() => {
    if (!post) return
    let rafId = 0

    const updateScrollState = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setProgress(ratio)
      setShowBackToTop(scrollTop > 420)

      if (post.headings.length > 0) {
        let current = post.headings[0].id
        for (const h of post.headings) {
          const el = document.getElementById(h.id)
          if (el && el.getBoundingClientRect().top <= 120) {
            current = h.id
          }
        }
        setActiveHeadingId(current)
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollState)
    }

    updateScrollState()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [post])

  useLayoutEffect(() => {
    const nav = tocNavRef.current
    if (!nav || !activeHeadingId) {
      setTocRail((prev) => ({ ...prev, visible: false }))
      return
    }
    const activeLink = nav.querySelector<HTMLElement>(
      `a[data-heading-id="${CSS.escape(activeHeadingId)}"]`,
    )
    if (!activeLink) {
      setTocRail((prev) => ({ ...prev, visible: false }))
      return
    }
    setTocRail({
      top: activeLink.offsetTop + 4,
      height: Math.max(12, activeLink.offsetHeight - 8),
      visible: true,
    })
  }, [activeHeadingId, post?.slug])

  if (!post) {
    return (
      <div className="animate-editorial-header mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <div className="font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
          404 · Article Not Found
        </div>
        <h1 className="mt-3 text-2xl font-bold text-[var(--fg)]">文章不存在或尚未发布</h1>
        <p className="mt-2 text-sm text-[var(--fg-secondary)]">
          该文章可能仍在草稿状态，或链接已变更。
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            to="/"
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)]"
          >
            返回文章列表
          </Link>
        </div>
      </div>
    )
  }

  // Fresh deterministic slugger per render to guarantee TOC <-> heading ID sync
  const nextHeadingSlug = createHeadingSlugger()
  const seriesIndex = series ? series.posts.findIndex((p) => p.slug === post.slug) : -1

  return (
    <>
      {/* Top reading progress hairline (crisp monochrome ink) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-[var(--fg)] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div key={post.slug} className="mx-auto max-w-[66rem] px-4 py-10 sm:px-6 sm:py-14">
        {/* Breadcrumb */}
        <nav
          aria-label="面包屑导航"
          className="animate-editorial-header flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--fg-muted)]"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            文章
          </Link>
          <span className="text-[var(--border-strong)]">/</span>
          <Link
            to={`/?category=${encodeURIComponent(post.category)}`}
            className="transition-colors hover:text-[var(--fg)]"
          >
            {post.category}
          </Link>
          {series ? (
            <>
              <span className="text-[var(--border-strong)]">/</span>
              <Link
                to={`/series/${series.slug}`}
                className="text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
              >
                {series.name}
              </Link>
            </>
          ) : null}
        </nav>

        <div className="mt-7 grid gap-12 lg:grid-cols-[minmax(0,1fr)_15.5rem]">
          {/* Main Editorial Article Column */}
          <article className="min-w-0 max-w-[44rem]">
            <header className="animate-editorial-header border-b border-[var(--border)] pb-7">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 font-mono text-xs tabular-nums text-[var(--fg-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <time dateTime={post.date}>{post.date}</time>
                </span>
                {post.updated && post.updated !== post.date ? (
                  <span>更新于 {post.updated}</span>
                ) : null}
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  约 {post.readingMinutes} 分钟
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" />
                  {post.wordCount} 字
                </span>
                {post.status === 'draft' ? (
                  <span className="rounded border border-[var(--draft-border)] bg-[var(--draft-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--draft)]">
                    DRAFT · 草稿预览
                  </span>
                ) : null}
              </div>

              <h1 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-[2.1rem] sm:leading-[1.24]">
                {post.title}
              </h1>

              {post.summary ? (
                <p className="mt-3.5 text-[0.96rem] leading-relaxed text-[var(--fg-secondary)]">
                  {post.summary}
                </p>
              ) : null}

              {post.tags.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/tags/${encodeURIComponent(tag)}`}
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                    >
                      <Hash className="h-2.5 w-2.5 opacity-65" />
                      {tag}
                    </Link>
                  ))}
                </div>
              ) : null}
            </header>

            {/* Smooth Collapsible Series Context Banner */}
            {series && seriesIndex !== -1 ? (
              <div
                style={{ '--stagger': 1, '--stagger-base': '50ms' } as CSSProperties}
                className="animate-stagger-item mt-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-card)]"
              >
                <button
                  type="button"
                  onClick={() => setSeriesOpen((prev) => !prev)}
                  aria-expanded={seriesOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg-subtle)]/60"
                >
                  <div className="flex min-w-0 items-center gap-2.5 text-xs">
                    <BookOpen className="h-4 w-4 shrink-0 text-[var(--fg)]" />
                    <span className="truncate font-medium text-[var(--fg)]">
                      专栏：{series.name}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--fg-muted)]">
                      第 {seriesIndex + 1} / {series.posts.length} 篇
                    </span>
                  </div>
                  <ChevronDown
                    className={[
                      'h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-transform duration-250',
                      seriesOpen ? 'rotate-180' : '',
                    ].join(' ')}
                  />
                </button>

                <div className="accordion-grid" data-open={seriesOpen}>
                  <div className="accordion-inner">
                    <ol className="divide-y divide-[var(--border)] border-t border-[var(--border)] bg-[var(--bg-subtle)]/35">
                      {series.posts.map((chapter, idx) => {
                        const isCurrent = chapter.slug === post.slug
                        return (
                          <li key={chapter.slug}>
                            {isCurrent ? (
                              <div className="flex items-baseline gap-3 bg-[var(--bg-elevated)]/60 px-4 py-2.5 text-xs font-semibold text-[var(--fg)]">
                                <span className="font-mono tabular-nums">
                                  {String(chapter.seriesOrder ?? idx + 1).padStart(2, '0')}
                                </span>
                                <span>{chapter.title}（当前）</span>
                              </div>
                            ) : (
                              <Link
                                to={`/blog/${chapter.slug}`}
                                className="flex items-baseline gap-3 px-4 py-2.5 text-xs text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                              >
                                <span className="font-mono tabular-nums text-[var(--fg-muted)]">
                                  {String(chapter.seriesOrder ?? idx + 1).padStart(2, '0')}
                                </span>
                                <span className="truncate">{chapter.title}</span>
                              </Link>
                            )}
                          </li>
                        )
                      })}
                    </ol>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Optional External Project Banner */}
            {post.projectName && post.projectUrl ? (
              <div
                style={{ '--stagger': 2, '--stagger-base': '50ms' } as CSSProperties}
                className="animate-stagger-item mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-2 text-[var(--fg-secondary)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--fg)]" />
                  <span>关联项目：{post.projectName}</span>
                </div>
                <a
                  href={post.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 font-medium text-[var(--fg)]"
                >
                  <span className="editorial-underline">查看项目展示页</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            ) : null}

            {/* Smooth Mobile TOC Drawer */}
            {post.headings.length > 0 ? (
              <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/50 lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  aria-expanded={mobileTocOpen}
                  className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-medium text-[var(--fg)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <List className="h-3.5 w-3.5 text-[var(--fg-muted)]" />
                    文章目录（{post.headings.length}）
                  </span>
                  <ChevronDown
                    className={[
                      'h-4 w-4 text-[var(--fg-muted)] transition-transform duration-250',
                      mobileTocOpen ? 'rotate-180' : '',
                    ].join(' ')}
                  />
                </button>
                <div className="accordion-grid" data-open={mobileTocOpen}>
                  <div className="accordion-inner">
                    <nav className="space-y-1.5 border-t border-[var(--border)] px-4 py-3 text-xs">
                      {post.headings.map((h) => (
                        <a
                          key={h.id}
                          href={`#${h.id}`}
                          onClick={() => setMobileTocOpen(false)}
                          className={[
                            'block truncate py-0.5 text-[var(--fg-secondary)] hover:text-[var(--fg)]',
                            h.level === 3 ? 'pl-3 text-[11px] text-[var(--fg-muted)]' : '',
                          ].join(' ')}
                        >
                          {h.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Markdown Body */}
            <div
              style={{ '--stagger': 3, '--stagger-base': '50ms' } as CSSProperties}
              className="animate-stagger-item prose-tech mt-8"
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={{
                  h2: ({ children, ...props }) => {
                    const id = nextHeadingSlug(flattenText(children))
                    return (
                      <h2 id={id} className="group flex items-baseline gap-2" {...props}>
                        <span>{children}</span>
                        <a
                          href={`#${id}`}
                          aria-label="本节链接"
                          className="font-mono text-sm font-normal text-[var(--fg-muted)] no-underline opacity-0 transition-opacity group-hover:opacity-100"
                        >
                          #
                        </a>
                      </h2>
                    )
                  },
                  h3: ({ children, ...props }) => {
                    const id = nextHeadingSlug(flattenText(children))
                    return (
                      <h3 id={id} className="group flex items-baseline gap-1.5" {...props}>
                        <span>{children}</span>
                        <a
                          href={`#${id}`}
                          aria-label="本节链接"
                          className="font-mono text-xs font-normal text-[var(--fg-muted)] no-underline opacity-0 transition-opacity group-hover:opacity-100"
                        >
                          #
                        </a>
                      </h3>
                    )
                  },
                  pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
                  table: ({ children, ...props }) => (
                    <div className="my-6 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg-card)]">
                      <table {...props}>{children}</table>
                    </div>
                  ),
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>

            {/* Prev / Next Navigation */}
            {adjacent.prev || adjacent.next ? (
              <nav
                aria-label="上下篇导航"
                className="mt-14 grid gap-3 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
              >
                {adjacent.prev ? (
                  <Link
                    to={`/blog/${adjacent.prev.slug}`}
                    className="editorial-card group rounded-xl p-4 hover:-translate-y-[1px]"
                  >
                    <div className="flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-[var(--fg-muted)]">
                      <ArrowLeft className="h-3 w-3 transition-transform duration-200 group-hover:-translate-x-1" />
                      <span>{adjacent.scope === 'series' ? '专栏上一篇' : '上一篇'}</span>
                    </div>
                    <div className="mt-1.5 line-clamp-2 text-sm font-medium text-[var(--fg)]">
                      <span className="editorial-underline">{adjacent.prev.title}</span>
                    </div>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {adjacent.next ? (
                  <Link
                    to={`/blog/${adjacent.next.slug}`}
                    className="editorial-card group rounded-xl p-4 hover:-translate-y-[1px] sm:text-right"
                  >
                    <div className="flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider text-[var(--fg-muted)] sm:justify-end">
                      <span>{adjacent.scope === 'series' ? '专栏下一篇' : '下一篇'}</span>
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                    <div className="mt-1.5 line-clamp-2 text-sm font-medium text-[var(--fg)]">
                      <span className="editorial-underline">{adjacent.next.title}</span>
                    </div>
                  </Link>
                ) : null}
              </nav>
            ) : null}

            {/* Related Posts */}
            {relatedPosts.length > 0 ? (
              <section className="mt-10 border-t border-[var(--border)] pt-8">
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  相关阅读
                </h2>
                <ul className="mt-3 divide-y divide-[var(--border)]">
                  {relatedPosts.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        to={`/blog/${rel.slug}`}
                        className="group flex items-baseline justify-between gap-4 py-3"
                      >
                        <span className="truncate text-sm text-[var(--fg-secondary)] transition-colors group-hover:text-[var(--fg)]">
                          <span className="editorial-underline">{rel.title}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--fg-muted)]">
                          {rel.date}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </article>

          {/* Right Sticky TOC Sidebar with smooth sliding active indicator */}
          <aside
            style={{ '--stagger': 2, '--stagger-base': '80ms' } as CSSProperties}
            className="animate-stagger-item hidden lg:block"
          >
            <div className="sticky top-24 space-y-5">
              <div>
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  On This Page
                </div>

                {post.headings.length === 0 ? (
                  <p className="mt-2.5 text-xs text-[var(--fg-muted)]">暂无目录标题</p>
                ) : (
                  <nav
                    ref={tocNavRef}
                    aria-label="文章目录"
                    className="relative mt-3 border-l border-[var(--border)]"
                  >
                    {/* Smooth sliding monochrome ink rail */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 -left-px w-[2px] rounded-full bg-[var(--fg)]"
                      style={{
                        transform: `translateY(${tocRail.top}px)`,
                        height: `${tocRail.height}px`,
                        opacity: tocRail.visible ? 1 : 0,
                        transition:
                          'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), height 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
                      }}
                    />

                    {post.headings.map((h) => {
                      const isActive = activeHeadingId === h.id
                      return (
                        <a
                          key={h.id}
                          data-heading-id={h.id}
                          href={`#${h.id}`}
                          className={[
                            'block py-1.5 text-xs leading-snug transition-colors duration-180',
                            h.level === 3 ? 'pl-5 text-[11.5px]' : 'pl-3.5',
                            isActive
                              ? 'font-medium text-[var(--fg)]'
                              : 'text-[var(--fg-muted)] hover:text-[var(--fg)]',
                          ].join(' ')}
                        >
                          {h.text}
                        </a>
                      )
                    })}
                  </nav>
                )}
              </div>

              {series ? (
                <Link
                  to={`/series/${series.slug}`}
                  className="editorial-card group block rounded-xl p-3.5 text-xs hover:-translate-y-[1px]"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                    Series
                  </div>
                  <div className="mt-1 font-semibold text-[var(--fg)]">
                    <span className="editorial-underline">{series.name}</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[var(--fg-muted)]">
                    第 {seriesIndex + 1} / {series.posts.length} 篇 →
                  </div>
                </Link>
              ) : null}

              {post.projectName && post.projectUrl ? (
                <a
                  href={post.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-card group block rounded-xl p-3.5 text-xs hover:-translate-y-[1px]"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                    Related Project
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 font-semibold text-[var(--fg)]">
                    <span className="editorial-underline">{post.projectName}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="mt-0.5 text-[var(--fg-muted)]">前往独立项目展示页</div>
                </a>
              ) : null}

              <div
                className={[
                  'transition-all duration-200',
                  showBackToTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0',
                ].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  回到顶部
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
