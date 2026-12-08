import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <div className="font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
        404 · Not Found
      </div>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)]">页面不存在</h1>
      <p className="mt-2 text-sm text-[var(--fg-secondary)]">请返回文章列表继续浏览。</p>
      <div className="mt-7 flex justify-center">
        <Link
          to="/"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)]"
        >
          返回工程博客
        </Link>
      </div>
    </div>
  )
}
