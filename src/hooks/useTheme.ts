import { useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'leikuman-theme'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const isFirstRender = useRef(true)

  useEffect(() => {
    const root = document.documentElement

    if (!isFirstRender.current) {
      root.classList.add('theme-switching')
    }
    isFirstRender.current = false

    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    // Force style recalc before restoring transitions so all elements switch in one crisp frame
    void window.getComputedStyle(root).color
    const raf = window.requestAnimationFrame(() => {
      root.classList.remove('theme-switching')
    })

    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // ignore storage errors
    }

    return () => {
      window.cancelAnimationFrame(raf)
      root.classList.remove('theme-switching')
    }
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return { theme, setTheme, toggleTheme }
}
