import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Github, Mail, Moon, Sun } from 'lucide-react'
import { SITE } from '../data/profile'
import { useTheme } from '../hooks/useTheme'

export function Layout() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [location.pathname, location.hash])

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)] selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-950">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--fg)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--accent)] text-[11px] font-mono font-semibold text-[var(--accent-fg)]">
              L
            </span>
            <span>{SITE.title}</span>
            <span className="text-xs font-normal text-[var(--fg-muted)]">/ Blog</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-[var(--fg-secondary)] transition-colors hover:border-[var(--border)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-transparent text-[var(--fg-secondary)] transition-colors hover:border-[var(--border)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-20 border-t border-[var(--border)] bg-[var(--bg-subtle)]">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2 text-xs text-[var(--fg-secondary)]">
            <span className="font-medium text-[var(--fg)]">{SITE.author}</span>
            <span className="text-[var(--fg-muted)]">·</span>
            <span className="font-mono text-[var(--fg-muted)]">{SITE.handle}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--fg-secondary)]">
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--fg)]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1 hover:text-[var(--fg)]"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
