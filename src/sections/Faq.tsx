import { useState } from 'react'
import { m } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faq } from '../content/text'
import { Section } from '../components/ui'
import { Reveal } from '../lib/motion'

/** Аккордеон: один вопрос открыт, остальные закрыты. Ответ проявляется по opacity, высота не анимируется. */
export function Faq({ items = faq }: { items?: typeof faq }) {
  const [open, setOpen] = useState(0)
  return (
    <Section id="faq" title="частые вопросы" className="bg-surface/40">
      <Reveal className="max-w-3xl divide-y divide-line border-y border-line">
        {items.map((f, i) => {
          const isOpen = open === i
          return (
            <div key={f.q}>
              <h3>
                <button type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-lg font-bold">
                  {f.q}
                  <ChevronDown size={20} aria-hidden="true" className={`shrink-0 text-accent-text transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              {isOpen && (
                <m.div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                  <p className="pb-6 text-muted">{f.a}</p>
                </m.div>
              )}
            </div>
          )
        })}
      </Reveal>
    </Section>
  )
}
