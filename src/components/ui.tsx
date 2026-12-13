import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../lib/motion'

export function Button({ to, variant = 'primary', className = '', ...rest }: { to: string; variant?: 'primary' | 'ghost' } & Omit<ComponentProps<'a'>, 'href'>) {
  const cls = `button button--${variant} ${className}`.trim()
  return /^(https?:|mailto:|tel:)/.test(to) ? <a href={to} className={cls} {...rest} /> : <Link to={to} className={cls} {...(rest as object)} />
}

export function Section({ id, title, text, children, tinted = false }: { id: string; title: string; text?: string; children: ReactNode; tinted?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tinted ? 'section section--tinted' : 'section'}>
      <div className="container">
        <Reveal className="section__head">
          <h2 id={`${id}-title`} className="section__title">{title}</h2>
          {text && <p className="section__text">{text}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function Logo({ className = 'logo' }: { className?: string }) {
  return (
    <svg viewBox="8 8 48 48" className={className} aria-hidden="true">
      <path d="M38 14v28a10 10 0 1 1-4-8" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="38" y="48" width="14" height="5" rx="2" fill="var(--accent)" />
    </svg>
  )
}
