import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

function parseArgs(argv) {
  const args = { _: [] }
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token.startsWith('--')) {
      const eq = token.indexOf('=')
      if (eq !== -1) {
        args[token.slice(2, eq)] = token.slice(eq + 1)
      } else {
        const key = token.slice(2)
        const next = argv[i + 1]
        if (next && !next.startsWith('--')) {
          args[key] = next
          i += 1
        } else {
          args[key] = 'true'
        }
      }
    } else {
      args._.push(token)
    }
  }
  return args
}

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u4e00-\u9fff\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function todayISO() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const args = parseArgs(process.argv.slice(2))
const rawSlug = args._[0] || args.slug

if (!rawSlug) {
  console.error(
    '用法: npm run new -- <slug> [--title "文章标题"] [--category "工程实践"] [--series "专栏名"] [--tags "tag1,tag2"] [--publish]',
  )
  process.exit(1)
}

const slug = slugify(rawSlug)
if (!slug) {
  console.error('错误: slug 无效，请使用字母、数字或连字符。')
  process.exit(1)
}

const postsDir = resolve(process.cwd(), 'src', 'content', 'posts')
mkdirSync(postsDir, { recursive: true })

const targetFile = resolve(postsDir, `${slug}.md`)
if (existsSync(targetFile)) {
  console.error(`错误: 文章已存在 -> ${targetFile}`)
  process.exit(1)
}

const title = args.title || slug
const category = args.category || '工程实践'
const series = args.series || ''
const status = args.publish === 'true' ? 'published' : 'draft'
const tags = args.tags
  ? args.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
  : []

const lines = [
  '---',
  `title: "${title.replace(/"/g, '\\"')}"`,
  `date: "${todayISO()}"`,
  'summary: ""',
  `category: "${category}"`,
]

if (series) {
  lines.push(`series: "${series}"`)
  lines.push('seriesOrder: 1')
}

lines.push(`tags: [${tags.map((t) => `"${t}"`).join(', ')}]`)
lines.push(`status: "${status}"`)
lines.push('---')
lines.push('')
lines.push('## 背景')
lines.push('')
lines.push('在这里开始写作...')
lines.push('')

writeFileSync(targetFile, lines.join('\n'), 'utf8')
console.log(`已创建文章: src/content/posts/${slug}.md (${status})`)
