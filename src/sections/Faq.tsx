import { useState } from 'react'
import { m } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faq } from '../content/text'
import { Section } from '../components/ui'
import { Reveal } from '../lib/motion'

export function Faq({ items = faq }: { items?: typeof faq }) {
  const [open, setOpen] = useState(0)
  return (
    <Section id="faq" title="частые вопросы" tinted>
      <Reveal className="faq">
        {items.map((f, i) => {
          const isOpen = open === i
          return (
            <div key={f.q}>
              <h3>
                <button type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}
                  className="faq__question">
                  {f.q}
                  <ChevronDown size={20} aria-hidden="true" className={isOpen ? 'faq__chevron is-open' : 'faq__chevron'} />
                </button>
              </h3>
              {isOpen && (
                <m.div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                  <p className="faq__answer">{f.a}</p>
                </m.div>
              )}
            </div>
          )
        })}
      </Reveal>
    </Section>
  )
}
