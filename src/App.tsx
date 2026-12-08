import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { BlogListPage } from './pages/BlogListPage'
import { NotFoundPage } from './pages/NotFoundPage'

const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((mod) => ({ default: mod.BlogPostPage })),
)

function ArticleFallback() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 text-xs font-mono text-[var(--fg-muted)] sm:px-6">
      Loading article...
    </div>
  )
}

export function App() {
  return (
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
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
