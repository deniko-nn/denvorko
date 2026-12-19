import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import site from '../../site.config.json'

export function CopyEmail({ className, children }: { className?: string; children?: ReactNode }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async (e: MouseEvent) => {
    if (!navigator.clipboard) return
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      window.location.href = `mailto:${site.email}`
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <span className="copy-email">
      <a href={`mailto:${site.email}`} className={className} onClick={copy}>{children}{site.email}</a>
      <span aria-hidden="true" className={copied ? 'copy-email__tip is-visible' : 'copy-email__tip'}>почта скопирована</span>
      <span role="status" className="copy-email__status">{copied ? 'почта скопирована' : ''}</span>
    </span>
  )
}
