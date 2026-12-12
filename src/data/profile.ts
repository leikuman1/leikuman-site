export interface SeriesMeta {
  description: string
  badge?: string
}

export const SITE = {
  title: 'leikuman1',
  siteName: 'leikuman1 · 工程博客',
  author: 'Bao Shiyu',
  handle: 'leikuman1',
  tagline: '系统设计、AI Agent 工程实践与长期技术笔记。',
  description: 'Bao Shiyu (leikuman1) 的个人技术博客：记录工程实践、系统架构拆解、排查复盘与持续思考。',
  githubUrl: 'https://github.com/leikuman1',
  email: '2775049706@qq.com',
  repoUrl: 'https://github.com/leikuman1/leikuman-site',
  defaultCategory: '随笔笔记',
} as const

export const NAV_ITEMS = [
  { to: '/', label: '文章', end: true },
  { to: '/series', label: '专栏', end: false },
  { to: '/archive', label: '归档', end: false },
  { to: '/tags', label: '标签', end: false },
] as const

/** Optional editorial descriptions for named series/columns */
export const SERIES_META: Record<string, SeriesMeta> = {
  'Svior 架构手记': {
    description:
      '围绕个人多角色 Agent 工作台 Svior 的原生运行时、上下文缓存保护、云边协同与全栈性能优化的真实工程复盘。',
    badge: '工程实录',
  },
}
