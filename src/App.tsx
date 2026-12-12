import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { DraftProvider } from './hooks/useDraftMode'
import { ArchivePage } from './pages/ArchivePage'
import { BlogListPage } from './pages/BlogListPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SeriesDetailPage } from './pages/SeriesDetailPage'
import { SeriesPage } from './pages/SeriesPage'
import { TagsPage } from './pages/TagsPage'

const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((mod) => ({ default: mod.BlogPostPage })),
)

function ArticleFallback() {
  return (
    <div className="mx-auto max-w-[66rem] px-4 py-16 font-mono text-xs text-[var(--fg-muted)] sm:px-6">
      Loading article...
    </div>
  )
}

export function App() {
  return (
    <DraftProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<BlogListPage />} />
            <Route path="blog" element={<Navigate to="/" replace />} />
            <Route
              path="blog/:slug"
              element={
                <Suspense fallback={<ArticleFallback />}>
                  <BlogPostPage />
                </Suspense>
              }
            />
            <Route path="series" element={<SeriesPage />} />
            <Route path="series/:slug" element={<SeriesDetailPage />} />
            <Route path="archive" element={<ArchivePage />} />
            <Route path="tags" element={<TagsPage />} />
            <Route path="tags/:tag" element={<TagsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DraftProvider>
  )
}

export default App
