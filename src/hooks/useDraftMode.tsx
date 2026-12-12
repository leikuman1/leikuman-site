import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { DRAFT_POSTS, PUBLISHED_POSTS, getVisiblePosts, type BlogPost } from '../lib/posts'

const SESSION_KEY = 'leikuman-draft-preview'

export interface DraftContextValue {
  /** Whether the user is allowed to see/toggle drafts (DEV, VITE_SHOW_DRAFTS, or ?drafts=1) */
  canPreviewDrafts: boolean
  /** Whether drafts are currently included in lists/pages */
  showDrafts: boolean
  /** Toggle draft visibility on/off */
  setShowDrafts: (next: boolean) => void
  toggleDrafts: () => void
  /** Exit production preview session */
  exitPreviewSession: () => void
  /** Posts currently visible under active draft setting */
  visiblePosts: BlogPost[]
  publishedCount: number
  draftCount: number
  isDev: boolean
}

const DraftContext = createContext<DraftContextValue | null>(null)

function readInitialDraftState(): { canPreview: boolean; showDrafts: boolean } {
  const isDev = import.meta.env.DEV
  const envEnabled = import.meta.env.VITE_SHOW_DRAFTS === 'true'

  if (typeof window === 'undefined') {
    return { canPreview: isDev || envEnabled, showDrafts: isDev || envEnabled }
  }

  const params = new URLSearchParams(window.location.search)
  const queryFlag = params.get('drafts')

  if (queryFlag === '1' || queryFlag === 'true') {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // ignore storage errors
    }
    return { canPreview: true, showDrafts: true }
  }

  if (queryFlag === '0' || queryFlag === 'false') {
    try {
      window.sessionStorage.removeItem(SESSION_KEY)
    } catch {
      // ignore storage errors
    }
    return { canPreview: isDev || envEnabled, showDrafts: false }
  }

  let sessionEnabled = false
  try {
    sessionEnabled = window.sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    sessionEnabled = false
  }

  const canPreview = isDev || envEnabled || sessionEnabled
  return { canPreview, showDrafts: canPreview }
}

export function DraftProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => readInitialDraftState(), [])
  const [canPreviewDrafts, setCanPreviewDrafts] = useState(initial.canPreview)
  const [showDrafts, setShowDrafts] = useState(initial.showDrafts)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const queryFlag = params.get('drafts')
    if (queryFlag === '1' || queryFlag === 'true') {
      setCanPreviewDrafts(true)
      setShowDrafts(true)
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // ignore
      }
    }
  }, [])

  const exitPreviewSession = () => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY)
    } catch {
      // ignore
    }
    setShowDrafts(false)
    if (!import.meta.env.DEV && import.meta.env.VITE_SHOW_DRAFTS !== 'true') {
      setCanPreviewDrafts(false)
    }
  }

  const value = useMemo<DraftContextValue>(
    () => ({
      canPreviewDrafts,
      showDrafts,
      setShowDrafts,
      toggleDrafts: () => setShowDrafts((prev) => !prev),
      exitPreviewSession,
      visiblePosts: getVisiblePosts(showDrafts),
      publishedCount: PUBLISHED_POSTS.length,
      draftCount: DRAFT_POSTS.length,
      isDev: import.meta.env.DEV,
    }),
    [canPreviewDrafts, showDrafts],
  )

  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>
}

export function useDraftMode(): DraftContextValue {
  const ctx = useContext(DraftContext)
  if (!ctx) {
    throw new Error('useDraftMode must be used inside DraftProvider')
  }
  return ctx
}
