import { SITE, SERIES_META } from '../data/profile'

export type PostStatus = 'published' | 'draft'

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  updated?: string
  summary: string
  category: string
  series?: string
  seriesSlug?: string
  seriesOrder?: number
  tags: string[]
  status: PostStatus
  pinned: boolean
  projectName?: string
  projectUrl?: string
  wordCount: number
  readingMinutes: number
  content: string
  plainText: string
  headings: TocHeading[]
}

export interface TaxonomyCount {
  name: string
  count: number
}

export interface SeriesInfo {
  slug: string
  name: string
  description: string
  badge?: string
  posts: BlogPost[]
  latestDate: string
  totalMinutes: number
}

export interface YearArchive {
  year: string
  posts: BlogPost[]
}

export interface AdjacentPosts {
  prev?: BlogPost
  next?: BlogPost
  scope: 'series' | 'timeline'
}

const rawModules = import.meta.glob<string>('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export function slugifyText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~()[\]{}]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function createHeadingSlugger() {
  const counts = new Map<string, number>()
  return (text: string): string => {
    const base = slugifyText(text) || 'section'
    const current = counts.get(base) ?? 0
    counts.set(base, current + 1)
    return current === 0 ? base : `${base}-${current + 1}`
  }
}

type FrontmatterValue = string | string[] | boolean | number

function parseScalar(rawVal: string): string | boolean | number {
  const trimmed = rawVal.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  if (trimmed === 'true') return true
  if (trimmed === 'false') return false
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed)
  return trimmed
}

function parseFrontmatter(raw: string): {
  data: Record<string, FrontmatterValue>
  body: string
} {
  const normalized = raw.replace(/\r\n/g, '\n').replace(/^\uFEFF/, '')
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized.trim() }
  }
  const endIdx = normalized.indexOf('\n---', 4)
  if (endIdx === -1) {
    return { data: {}, body: normalized.trim() }
  }
  const afterDelimiter = normalized.slice(endIdx + 4)
  if (afterDelimiter.length > 0 && !afterDelimiter.startsWith('\n')) {
    return { data: {}, body: normalized.trim() }
  }

  const fmBlock = normalized.slice(4, endIdx)
  const body = afterDelimiter.replace(/^\n/, '').trim()
  const data: Record<string, FrontmatterValue> = {}

  let activeListKey: string | null = null

  for (const line of fmBlock.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    if (activeListKey && /^\s*-\s+/.test(line)) {
      const item = trimmed.replace(/^-\s+/, '')
      const existing = data[activeListKey]
      if (Array.isArray(existing)) {
        existing.push(String(parseScalar(item)))
      }
      continue
    }

    activeListKey = null
    const colon = line.indexOf(':')
    if (colon === -1) continue

    const key = line.slice(0, colon).trim()
    const rawVal = line.slice(colon + 1).trim()
    if (!key) continue

    if (!rawVal) {
      data[key] = []
      activeListKey = key
      continue
    }

    if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
      data[key] = rawVal
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => String(parseScalar(item)))
    } else {
      data[key] = parseScalar(rawVal)
    }
  }

  return { data, body }
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .trim()
}

function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = []
  const slugger = createHeadingSlugger()
  let inCodeBlock = false
  let fenceChar = ''

  for (const line of markdown.split('\n')) {
    const trimmed = line.trim()
    const fenceMatch = /^(`{3,}|~{3,})/.exec(trimmed)
    if (fenceMatch) {
      const char = fenceMatch[1][0]
      if (!inCodeBlock) {
        inCodeBlock = true
        fenceChar = char
      } else if (char === fenceChar) {
        inCodeBlock = false
        fenceChar = ''
      }
      continue
    }
    if (inCodeBlock) continue

    const match = /^(#{2,3})\s+(.+)$/.exec(trimmed)
    if (!match) continue
    const level = match[1].length as 2 | 3
    const text = stripInlineMarkdown(match[2])
    headings.push({
      id: slugger(text),
      text,
      level,
    })
  }
  return headings
}

function toPlainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, ' $1 ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, ' $1 ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[`*_~>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function computeReadingStats(plainText: string): { wordCount: number; readingMinutes: number } {
  const cjkChars = (plainText.match(/[\u4e00-\u9fff]/g) || []).length
  const latinWords = plainText
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter((w) => /[a-zA-Z0-9]/.test(w)).length
  const wordCount = cjkChars + latinWords
  const readingMinutes = Math.max(1, Math.ceil(cjkChars / 320 + latinWords / 220))
  return { wordCount, readingMinutes }
}

function readString(val: FrontmatterValue | undefined): string | undefined {
  if (typeof val === 'string') {
    const trimmed = val.trim()
    return trimmed || undefined
  }
  if (typeof val === 'number') return String(val)
  return undefined
}

function readNumber(val: FrontmatterValue | undefined): number | undefined {
  if (typeof val === 'number' && Number.isFinite(val)) return val
  if (typeof val === 'string' && /^-?\d+(\.\d+)?$/.test(val.trim())) {
    return Number(val.trim())
  }
  return undefined
}

export const ALL_POSTS: BlogPost[] = Object.entries(rawModules)
  .map(([path, raw]) => {
    const filename = path.split('/').pop() || ''
    const slug = filename.replace(/\.md$/, '')
    const { data, body } = parseFrontmatter(raw)

    const tags = Array.isArray(data.tags)
      ? Array.from(new Set(data.tags.map((t) => t.trim()).filter(Boolean)))
      : []

    const status: PostStatus = data.status === 'draft' ? 'draft' : 'published'
    const series = readString(data.series)
    const plainText = toPlainText(body)
    const { wordCount, readingMinutes } = computeReadingStats(plainText)

    return {
      slug,
      title: readString(data.title) ?? slug,
      date: readString(data.date) ?? '2026-12-01',
      updated: readString(data.updated),
      summary: readString(data.summary) ?? '',
      category: readString(data.category) ?? SITE.defaultCategory,
      series,
      seriesSlug: series ? slugifyText(series) : undefined,
      seriesOrder: readNumber(data.seriesOrder),
      tags,
      status,
      pinned: data.pinned === true,
      projectName: readString(data.projectName),
      projectUrl: readString(data.projectUrl),
      wordCount,
      readingMinutes,
      content: body,
      plainText,
      headings: extractHeadings(body),
    }
  })
  .sort((a, b) => {
    const dateDiff = b.date.localeCompare(a.date)
    if (dateDiff !== 0) return dateDiff
    return a.slug.localeCompare(b.slug)
  })

export const PUBLISHED_POSTS: BlogPost[] = ALL_POSTS.filter((p) => p.status === 'published')
export const DRAFT_POSTS: BlogPost[] = ALL_POSTS.filter((p) => p.status === 'draft')

export function getVisiblePosts(includeDrafts: boolean): BlogPost[] {
  return includeDrafts ? ALL_POSTS : PUBLISHED_POSTS
}

export function getPostBySlug(slug: string, includeDrafts: boolean): BlogPost | undefined {
  const pool = getVisiblePosts(includeDrafts)
  return pool.find((p) => p.slug === slug)
}

export function getCategories(posts: BlogPost[]): TaxonomyCount[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1)
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'))
}

export function getTags(posts: BlogPost[]): TaxonomyCount[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'))
}

export function getSeriesList(posts: BlogPost[]): SeriesInfo[] {
  const grouped = new Map<string, BlogPost[]>()
  for (const post of posts) {
    if (!post.series) continue
    const list = grouped.get(post.series) ?? []
    list.push(post)
    grouped.set(post.series, list)
  }

  return Array.from(grouped.entries())
    .map(([name, seriesPosts]) => {
      const ordered = [...seriesPosts].sort((a, b) => {
        if (a.seriesOrder !== undefined && b.seriesOrder !== undefined) {
          return a.seriesOrder - b.seriesOrder
        }
        if (a.seriesOrder !== undefined) return -1
        if (b.seriesOrder !== undefined) return 1
        return a.date.localeCompare(b.date)
      })
      const latestDate = ordered.reduce(
        (latest, p) => (p.date > latest ? p.date : latest),
        ordered[0]?.date ?? '',
      )
      const totalMinutes = ordered.reduce((sum, p) => sum + p.readingMinutes, 0)
      const meta = SERIES_META[name]

      return {
        slug: slugifyText(name),
        name,
        description:
          meta?.description ??
          `共收录 ${ordered.length} 篇围绕「${name}」展开的系列文章，按章节顺序编排。`,
        badge: meta?.badge,
        posts: ordered,
        latestDate,
        totalMinutes,
      }
    })
    .sort((a, b) => b.latestDate.localeCompare(a.latestDate))
}

export function getSeriesBySlug(slug: string, posts: BlogPost[]): SeriesInfo | undefined {
  return getSeriesList(posts).find((s) => s.slug === slug)
}

export function getArchiveByYear(posts: BlogPost[]): YearArchive[] {
  const grouped = new Map<string, BlogPost[]>()
  for (const post of posts) {
    const year = post.date.slice(0, 4) || '未归档'
    const list = grouped.get(year) ?? []
    list.push(post)
    grouped.set(year, list)
  }
  return Array.from(grouped.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([year, yearPosts]) => ({ year, posts: yearPosts }))
}

export function getAdjacentPosts(post: BlogPost, posts: BlogPost[]): AdjacentPosts {
  if (post.seriesSlug) {
    const series = getSeriesBySlug(post.seriesSlug, posts)
    if (series && series.posts.length > 1) {
      const idx = series.posts.findIndex((p) => p.slug === post.slug)
      if (idx !== -1) {
        return {
          prev: idx > 0 ? series.posts[idx - 1] : undefined,
          next: idx < series.posts.length - 1 ? series.posts[idx + 1] : undefined,
          scope: 'series',
        }
      }
    }
  }

  const idx = posts.findIndex((p) => p.slug === post.slug)
  if (idx === -1) return { scope: 'timeline' }
  return {
    prev: idx < posts.length - 1 ? posts[idx + 1] : undefined,
    next: idx > 0 ? posts[idx - 1] : undefined,
    scope: 'timeline',
  }
}

export function getRelatedPosts(post: BlogPost, posts: BlogPost[], limit = 3): BlogPost[] {
  const tagSet = new Set(post.tags)
  return posts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => {
      let score = 0
      if (post.series && candidate.series === post.series) score += 3
      if (candidate.category === post.category) score += 2
      for (const tag of candidate.tags) {
        if (tagSet.has(tag)) score += 2
      }
      return { candidate, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.candidate.date.localeCompare(a.candidate.date))
    .slice(0, limit)
    .map((item) => item.candidate)
}

export function formatShortDate(dateStr: string): string {
  const parts = dateStr.split('-')
  if (parts.length >= 3) return `${parts[1]}-${parts[2]}`
  return dateStr
}

export function extractMatchSnippet(text: string, query: string, radius = 48): string | null {
  const q = query.trim().toLowerCase()
  if (!q) return null
  const idx = text.toLowerCase().indexOf(q)
  if (idx === -1) return null
  const start = Math.max(0, idx - radius)
  const end = Math.min(text.length, idx + q.length + radius)
  const prefix = start > 0 ? '…' : ''
  const suffix = end < text.length ? '…' : ''
  return `${prefix}${text.slice(start, end).trim()}${suffix}`
}
