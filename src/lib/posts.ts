export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  status: 'published' | 'draft'
  projectName?: string
  projectUrl?: string
  readingMinutes: number
  content: string
  headings: TocHeading[]
}

const rawModules = import.meta.glob<string>('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~()[\]{}]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
}

function parseFrontmatter(raw: string): { data: Record<string, string | string[]>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized }
  }
  const endIdx = normalized.indexOf('\n---\n', 4)
  if (endIdx === -1) {
    return { data: {}, body: normalized }
  }
  const fmBlock = normalized.slice(4, endIdx)
  const body = normalized.slice(endIdx + 5).trim()
  const data: Record<string, string | string[]> = {}

  for (const line of fmBlock.split('\n')) {
    const colon = line.indexOf(':')
    if (colon === -1) continue
    const key = line.slice(0, colon).trim()
    const rawVal = line.slice(colon + 1).trim()
    if (!key) continue
    if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
      data[key] = rawVal
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean)
    } else {
      data[key] = rawVal.replace(/^["']|["']$/g, '')
    }
  }
  return { data, body }
}

function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = []
  let inCodeBlock = false
  for (const line of markdown.split('\n')) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock
      continue
    }
    if (inCodeBlock) continue
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim())
    if (!match) continue
    const level = match[1].length as 2 | 3
    const text = match[2].replace(/[`*_]/g, '').trim()
    headings.push({
      id: slugifyHeading(text),
      text,
      level,
    })
  }
  return headings
}

function estimateReadingMinutes(markdown: string): number {
  const stripped = markdown.replace(/```[\s\S]*?```/g, ' ').replace(/[#*`>\-\n]/g, ' ')
  const cjkChars = (stripped.match(/[\u4e00-\u9fff]/g) || []).length
  const words = stripped.replace(/[\u4e00-\u9fff]/g, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(cjkChars / 320 + words / 220))
}

export const ALL_POSTS: BlogPost[] = Object.entries(rawModules)
  .map(([path, raw]) => {
    const filename = path.split('/').pop() || ''
    const slug = filename.replace(/\.md$/, '')
    const { data, body } = parseFrontmatter(raw)
    const tags = Array.isArray(data.tags) ? data.tags : []
    const status: BlogPost['status'] = data.status === 'draft' ? 'draft' : 'published'
    return {
      slug,
      title: typeof data.title === 'string' && data.title ? data.title : slug,
      date: typeof data.date === 'string' && data.date ? data.date : '2026-12',
      summary: typeof data.summary === 'string' ? data.summary : '',
      tags,
      status,
      projectName: typeof data.projectName === 'string' && data.projectName ? data.projectName : undefined,
      projectUrl: typeof data.projectUrl === 'string' && data.projectUrl ? data.projectUrl : undefined,
      readingMinutes: estimateReadingMinutes(body),
      content: body,
      headings: extractHeadings(body),
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find((p) => p.slug === slug)
}

export function getAllTags(): string[] {
  const set = new Set<string>()
  for (const post of ALL_POSTS) {
    for (const tag of post.tags) set.add(tag)
  }
  return Array.from(set)
}

export { slugifyHeading }
