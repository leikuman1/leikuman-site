import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Eye, EyeOff, Github, Mail, Moon, Search, Sun } from 'lucide-react'
import { NAV_ITEMS, SITE } from '../data/profile'
import { useDraftMode } from '../hooks/useDraftMode'
import { useTheme } from '../hooks/useTheme'
import { SearchModal } from './SearchModal'

interface NavIndicator {
  left: number
  width: number
  visible: boolean
}

export function Layout() {
  const { theme, toggleTheme } = useTheme()
  const { canPreviewDrafts, showDrafts, toggleDrafts, exitPreviewSession, draftCount, isDev } =
    useDraftMode()
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  const navRef = useRef<HTMLElement>(null)
  const [indicator, setIndicator] = useState<NavIndicator>({ left: 0, width: 0, visible: false })
  const [indicatorAnimated, setIndicatorAnimated] = useState(false)

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [location.pathname, location.hash])

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const nav = navRef.current
      if (!nav) return
      const activeEl = nav.querySelector<HTMLElement>('a[aria-current="page"]')
      if (!activeEl) {
        setIndicator((prev) => ({ ...prev, visible: false }))
        return
      }
      const pad = 10
      const nextLeft = activeEl.offsetLeft + pad
      const nextWidth = Math.max(0, activeEl.offsetWidth - pad * 2)
      setIndicator({ left: nextLeft, width: nextWidth, visible: true })
    }

    updateIndicator()
    // Enable smooth glide after initial paint so first load never sweeps from x=0
    const raf = window.requestAnimationFrame(() => setIndicatorAnimated(true))
    window.addEventListener('resize', updateIndicator)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', updateIndicator)
    }
  }, [location.pathname])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
        return
      }
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(
          document.activeElement instanceof HTMLInputElement ||
          document.activeElement instanceof HTMLTextAreaElement ||
          (document.activeElement as HTMLElement | null)?.isContentEditable
        )
      ) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--fg)] selection:bg-[var(--fg)] selection:text-[var(--bg)]">
      {/* Optional non-dev staging preview notice */}
      {!isDev && canPreviewDrafts && showDrafts ? (
        <div className="border-b border-[var(--draft-border)] bg-[var(--draft-soft)] px-4 py-1.5 text-center font-mono text-[11px] text-[var(--draft)]">
          <span>草稿预览模式已开启（含 {draftCount} 篇未发布草稿）</span>
          <button
            type="button"
            onClick={exitPreviewSession}
            className="ml-3 cursor-pointer underline underline-offset-2 hover:opacity-80"
          >
            退出预览
          </button>
        </div>
      ) : null}

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-[56rem] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-7">
            <Link
              to="/"
              className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--fg)]"
            >
              <span className="relative flex h-6 w-6 items-center justify-center rounded-md bg-[var(--accent)] font-mono text-[11px] font-semibold text-[var(--accent-fg)] transition-transform duration-200 group-hover:scale-[1.04]">
                L
                <span className="absolute right-1 bottom-1 h-1 w-1 rounded-full bg-[var(--accent-fg)] opacity-55" />
              </span>
              <span>{SITE.title}</span>
            </Link>

            <nav
              ref={navRef}
              aria-label="主导航"
              className="relative hidden items-center gap-1 sm:flex"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      'relative rounded-md px-2.5 py-1.5 text-[13px] transition-colors duration-200',
                      isActive
                        ? 'font-medium text-[var(--fg)]'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Sliding monochrome active indicator */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] rounded-full bg-[var(--fg)]"
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: `${indicator.width}px`,
                  opacity: indicator.visible ? 1 : 0,
                  transition: indicatorAnimated
                    ? 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), width 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease'
                    : 'none',
                }}
              />
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="站内搜索"
              className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-card)] px-2.5 text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">搜索</span>
              <kbd className="hidden rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1 font-mono text-[10px] sm:inline">
                ⌘K
              </kbd>
            </button>

            {canPreviewDrafts && draftCount > 0 ? (
              <button
                type="button"
                onClick={toggleDrafts}
                title={showDrafts ? '当前显示草稿，点击切换为正式视图' : '当前仅显示已发布文章，点击预览草稿'}
                className={[
                  'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-2 font-mono text-[11px] transition-colors',
                  showDrafts
                    ? 'border-[var(--draft-border)] bg-[var(--draft-soft)] text-[var(--draft)]'
                    : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]',
                ].join(' ')}
              >
                {showDrafts ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span className="hidden md:inline">{showDrafts ? '含草稿' : '正式视图'}</span>
              </button>
            ) : null}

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

        {/* Clean mobile navigation row */}
        <nav
          aria-label="移动端导航"
          className="flex items-center gap-1 overflow-x-auto border-t border-[var(--border)] px-4 py-1.5 sm:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'rounded-md px-2.5 py-1 text-xs transition-colors',
                  isActive
                    ? 'bg-[var(--bg-elevated)] font-medium text-[var(--fg)]'
                    : 'text-[var(--fg-muted)]',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-24 border-t border-[var(--border)] bg-[var(--bg-subtle)]/55">
        <div className="mx-auto flex max-w-[56rem] flex-col gap-5 px-4 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[var(--fg-secondary)]">
              <span className="font-semibold text-[var(--fg)]">{SITE.author}</span>
              <span className="text-[var(--fg-muted)]">·</span>
              <span className="font-mono text-[var(--fg-muted)]">{SITE.handle}</span>
            </div>
            <p className="text-xs text-[var(--fg-muted)]">{SITE.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--fg-secondary)]">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="transition-colors hover:text-[var(--fg)]">
                {item.label}
              </Link>
            ))}
            <span className="hidden text-[var(--border-strong)] sm:inline">|</span>
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--fg)]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--fg)]"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </div>
        </div>
      </footer>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
