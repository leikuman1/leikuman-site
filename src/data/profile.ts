export interface SecondaryProject {
  name: string
  tagline: string
  description: string
  stack: string[]
  repoUrl: string
  visibility: 'public' | 'private'
  year: string
}

export const PROFILE = {
  name: 'Bao Shiyu',
  handle: 'leikuman1',
  role: 'AI Agent 全栈工程师',
  roleEn: 'AI Agent Full-Stack Engineer',
  headline: '构建高韧性、可观测的 Agent 运行时与全栈协作系统',
  bio: '专注 AI Agent Runtime、Context Engineering 与云边协同全栈开发。坚持用真实生产约束、量化评测与可追溯排障来打磨智能体工程底座，而非止步于套壳 Demo。',
  location: 'Anhui, China · Anhui Normal University',
  githubUrl: 'https://github.com/leikuman1',
  email: '2775049706@qq.com',
  focusAreas: [
    {
      label: 'Agent Runtime',
      detail: '原生 OpenAI SDK ReAct 循环、同轮思考续传、工具熔断与预算治理',
    },
    {
      label: 'Context Engineering',
      detail: 'KV-Cache 前缀保留压缩、四层作用域记忆、SQLite WAL 写穿与消融评测',
    },
    {
      label: 'Full-Stack & Edge',
      detail: 'Python FastAPI + React/TS + Rust/Tauri 边缘节点与 Tailscale 私网直连',
    },
  ],
  techStack: [
    'Python',
    'FastAPI',
    'OpenAI SDK',
    'SQLite WAL / FTS5',
    'TypeScript',
    'React',
    'Vite',
    'Rust / Tauri v2',
    'Tailscale WSS',
    'MCP',
    'PostgreSQL / pgvector',
    'pytest',
  ],
} as const

export const OTHER_PROJECTS: SecondaryProject[] = [
  {
    name: 'Zhiyue',
    tagline: '可信学术论文 RAG 与多篇对比 Agent',
    description:
      '自研双栏 PDF 解析器，结合 PostgreSQL + pgvector/GIN 混合 RRF 召回与 BGE-Reranker 重排，内置拒答门控与可复现评测集。',
    stack: ['Python', 'PostgreSQL', 'pgvector', 'BGE-Reranker', 'Eval'],
    repoUrl: 'https://github.com/leikuman1/zhiyue',
    visibility: 'private',
    year: '2026',
  },
  {
    name: 'Cartograph',
    tagline: '代码仓库结构分析与导览 Agent',
    description:
      '面向真实代码仓库的静态依赖图谱与文件角色推理 Agent，支持 CommonJS/ESM 依赖分析、框架路由提取与 LangSmith 评测基线。',
    stack: ['TypeScript', 'React', 'AST Analysis', 'LangSmith'],
    repoUrl: 'https://github.com/leikuman1/Cartograph',
    visibility: 'public',
    year: '2026',
  },
  {
    name: 'Aether',
    tagline: '轻量 RAG 与图式工作流 Agent 实验底座',
    description:
      '基于 FastAPI 与 LangGraph 构建的轻量检索增强智能体原型，用于早期验证状态流转与检索管线设计。',
    stack: ['Python', 'FastAPI', 'LangGraph', 'RAG'],
    repoUrl: 'https://github.com/leikuman1/Aether',
    visibility: 'public',
    year: '2026',
  },
]
