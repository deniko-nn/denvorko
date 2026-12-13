import type { ReactNode } from 'react'
import { m } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1] as const // ease-out для появлений

const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }

/** Плавное появление при прокрутке; дети с <Item> появляются по очереди (stagger). Только transform и opacity. */
export function Stagger({ children, className, gap = 0.08 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <m.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ staggerChildren: gap }}>
      {children}
    </m.div>
  )
}

export function Item({ children, className }: { children: ReactNode; className?: string }) {
  return <m.div className={className} variants={item}>{children}</m.div>
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.6, ease, delay }}>
      {children}
    </m.div>
  )
}
