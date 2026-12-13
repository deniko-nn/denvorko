import type { ReactNode } from 'react'
import { m } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1] as const

const DIST = 120
const move = { type: 'spring', duration: 1.6, bounce: 0.35 } as const
const fadeIn = { duration: 0.5, ease }
const viewport = { once: true, margin: '0px 0px -10% 0px' }

export const rise = (delay = 0) => ({
  initial: { opacity: 0, y: DIST },
  whileInView: { opacity: 1, y: 0 },
  viewport,
  transition: { y: { ...move, delay }, opacity: { ...fadeIn, delay } },
})

export const enter = (delay = 0) => ({
  initial: { opacity: 0, y: DIST },
  animate: { opacity: 1, y: 0 },
  transition: { y: { ...move, delay }, opacity: { ...fadeIn, delay } },
})

const item = { hidden: { opacity: 0, y: DIST }, show: { opacity: 1, y: 0, transition: { y: move, opacity: fadeIn } } }

export function Stagger({ children, className, gap = 0.08 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <m.div className={className} initial="hidden" whileInView="show" viewport={viewport} transition={{ staggerChildren: gap }}>
      {children}
    </m.div>
  )
}

export function Item({ children, className }: { children: ReactNode; className?: string }) {
  return <m.div className={className} variants={item}>{children}</m.div>
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <m.div className={className} {...rise(delay)}>{children}</m.div>
}
