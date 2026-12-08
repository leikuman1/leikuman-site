import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { SviorPage } from './pages/SviorPage'
import { BlogListPage } from './pages/BlogListPage'
import { NotFoundPage } from './pages/NotFoundPage'

const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((mod) => ({ default: mod.BlogPostPage })),
)

function ArticleFallback() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 text-xs font-mono text-[var(--fg-muted)] sm:px-6">
      Loading article...
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="projects/svior" element={<SviorPage />} />
          <Route path="blog" element={<BlogListPage />} />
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
