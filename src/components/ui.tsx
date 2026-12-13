import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../lib/motion'

export const wrap = 'mx-auto w-full max-w-[1360px] px-5 sm:px-8'

const base = 'inline-flex items-center justify-center gap-2 rounded-md px-5 h-12 text-[15px] font-bold transition duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none'
const variants = {
  primary: 'bg-accent text-accent-ink hover:brightness-105',
  ghost: 'border border-line text-fg hover:bg-surface-2',
}

/** Кнопка-ссылка. Внутренние адреса идут через роутер, внешние обычным <a>. */
export function Button({ to, variant = 'primary', className = '', ...rest }: { to: string; variant?: keyof typeof variants } & Omit<ComponentProps<'a'>, 'href'>) {
  const cls = `${base} ${variants[variant]} ${className}`
  return /^(https?:|mailto:|tel:)/.test(to) ? <a href={to} className={cls} {...rest} /> : <Link to={to} className={cls} {...(rest as object)} />
}

/** Секция с заголовком второго уровня. */
export function Section({ id, title, text, children, className = '' }: { id: string; title: string; text?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 md:py-28 ${className}`}>
      <div className={wrap}>
        <Reveal className="mb-12 max-w-3xl md:mb-16">
          <h2 id={`${id}-title`} className="text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">{title}</h2>
          {text && <p className="mt-5 max-w-2xl text-lg text-muted">{text}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function Logo({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="8 8 48 48" className={className} aria-hidden="true">
      <path d="M38 14v28a10 10 0 1 1-4-8" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="38" y="48" width="14" height="5" rx="2" fill="var(--accent)" />
    </svg>
  )
}
