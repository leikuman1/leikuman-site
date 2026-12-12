import { isValidElement, useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

function extractText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractText).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children)
  }
  return ''
}

function extractLanguage(children: ReactNode): string | null {
  if (!isValidElement<{ className?: string }>(children)) return null
  const cls = children.props.className || ''
  const match = /language-([a-zA-Z0-9_+-]+)/.exec(cls)
  return match ? match[1] : null
}

export function CodeBlock({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = useState(false)
  const language = extractLanguage(children)

  const handleCopy = async () => {
    const raw = extractText(children).replace(/\n$/, '')
    if (!raw) return
    try {
      await navigator.clipboard.writeText(raw)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <div className="my-5 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-card)]/60 px-3.5 py-2">
        <span className="font-mono text-[11px] tracking-wide text-[var(--fg-muted)]">
          {language ?? 'text'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="复制代码"
          className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[11px] text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--fg)]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[var(--fg)]" />
              <span className="text-[var(--fg)]">已复制</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>复制</span>
            </>
          )}
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  )
}
