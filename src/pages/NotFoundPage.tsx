import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export function NotFoundPage() {
  usePageTitle('404')

  return (
    <div className="animate-editorial-header mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <div className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]">
        404 · Not Found
      </div>
      <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)]">页面不存在</h1>
      <p className="mt-2.5 text-sm text-[var(--fg-secondary)]">
        链接可能已经移动，或文章仍在撰写中。
      </p>
      <div className="mt-7 flex items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
        >
          返回首页
        </Link>
        <Link
          to="/archive"
          className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
        >
          浏览归档
        </Link>
      </div>
    </div>
  )
}
