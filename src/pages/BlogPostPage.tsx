import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import { ArrowLeft, ArrowRight, Calendar, Clock, Layers } from 'lucide-react'
import { getPostBySlug, slugifyHeading } from '../lib/posts'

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
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="font-mono text-xs text-[var(--fg-muted)]">404 · ARTICLE NOT FOUND</div>
        <h1 className="mt-3 text-2xl font-bold text-[var(--fg)]">文章不存在或尚未发布</h1>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/blog"
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)]"
          >
            返回工程博客
          </Link>
          <Link
            to="/projects/svior"
            className="rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--fg)]"
          >
            查看 Svior 展示页
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        返回工程博客
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Main Article */}
        <article className="min-w-0 lg:col-span-9">
          <header className="border-b border-[var(--border)] pb-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--fg-muted)]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                约 {post.readingMinutes} 分钟
              </span>
              {post.status === 'draft' ? (
                <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-700 dark:text-amber-400">
                  大纲占位 · 待填充完整正文
                </span>
              ) : null}
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl sm:leading-tight">
              {post.title}
            </h1>

            {post.summary ? (
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {post.summary}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {post.project === 'svior' ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-xs">
              <div className="flex items-center gap-2 text-[var(--fg-secondary)]">
                <Layers className="h-4 w-4 text-[var(--fg)]" />
                <span>本文属于 Svior 个人智能体中枢工程复盘系列</span>
              </div>
              <Link
                to="/projects/svior#architecture"
                className="inline-flex items-center gap-1 font-medium text-[var(--fg)] hover:underline"
              >
                查看 Svior 系统架构
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : null}

          <div className="prose-tech mt-8">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              components={{
                h2: ({ children, ...props }) => {
                  const id = slugifyHeading(flattenText(children))
                  return (
                    <h2 id={id} {...props}>
                      {children}
                    </h2>
                  )
                },
                h3: ({ children, ...props }) => {
                  const id = slugifyHeading(flattenText(children))
                  return (
                    <h3 id={id} {...props}>
                      {children}
                    </h3>
                  )
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </article>

        {/* Right Sticky TOC */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                On This Page
              </div>
              {post.headings.length === 0 ? (
                <p className="mt-2 text-xs text-[var(--fg-muted)]">暂无二级标题</p>
              ) : (
                <nav className="mt-3 space-y-1.5 text-xs">
                  {post.headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={[
                        'block truncate text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]',
                        h.level === 3 ? 'pl-3 text-[11px] text-[var(--fg-muted)]' : '',
                      ].join(' ')}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              )}
            </div>

            {post.project === 'svior' ? (
              <Link
                to="/projects/svior"
                className="block rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-xs transition-colors hover:border-[var(--fg)]"
              >
                <div className="font-mono text-[10px] text-[var(--fg-muted)]">RELATED PROJECT</div>
                <div className="mt-1 font-semibold text-[var(--fg)]">Svior 个人智能体中枢</div>
                <div className="mt-1 text-[var(--fg-secondary)]">
                  回到交互架构图与全部排障清单 →
                </div>
              </Link>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  )
}
