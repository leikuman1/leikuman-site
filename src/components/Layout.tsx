import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Github, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { SITE } from '../data/profile'
import { useTheme } from '../hooks/useTheme'

export function Layout() {
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const isBlogActive = location.pathname === '/' || location.pathname.startsWith('/blog')
  const isSviorActive = location.pathname.startsWith('/svior')

  useEffect(() => {
    setMobileOpen(false)
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [location.pathname, location.hash])

  const navLinkClass = (active: boolean) =>
    [
      'rounded-md px-3 py-1.5 text-sm transition-colors',
      active
        ? 'bg-[var(--bg-elevated)] font-medium text-[var(--fg)]'
        : 'text-[var(--fg-secondary)] hover:text-[var(--fg)]',
    ].join(' ')

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)] selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-950">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--fg)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--accent)] text-[11px] font-mono font-semibold text-[var(--accent-fg)]">
              L
            </span>
            <span>{SITE.title}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
            <Link to="/" className={navLinkClass(isBlogActive)}>
              工程博客
            </Link>
            <Link to="/svior" className={navLinkClass(isSviorActive)}>
              Svior 项目
            </Link>
          </nav>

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
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="展开导航菜单"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] text-[var(--fg-secondary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-1">
              <Link to="/" className={navLinkClass(isBlogActive)}>
                工程博客
              </Link>
              <Link to="/svior" className={navLinkClass(isSviorActive)}>
                Svior 项目
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-20 border-t border-[var(--border)] bg-[var(--bg-subtle)]">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2 text-xs text-[var(--fg-secondary)]">
            <span className="font-medium text-[var(--fg)]">{SITE.author}</span>
            <span className="text-[var(--fg-muted)]">·</span>
            <span className="font-mono text-[var(--fg-muted)]">{SITE.handle}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--fg-secondary)]">
            <Link to="/" className="hover:text-[var(--fg)]">
              工程博客
            </Link>
            <Link to="/svior" className="hover:text-[var(--fg)]">
              Svior 项目
            </Link>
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
