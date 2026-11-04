import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { cx } from '../lib/cx'

export interface AccordionItem {
  question: string
  answer: React.ReactNode
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <div className="border-t border-line">
      {items.map((item, index) => {
        const isOpen = open === index
        const buttonId = `${baseId}-knop-${index}`
        const panelId = `${baseId}-paneel-${index}`
        return (
          <div key={item.question} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span
                  className={cx(
                    'text-[16px] font-display font-semibold tracking-[-0.02em] transition-colors duration-150',
                    isOpen ? 'text-clay' : 'text-ink group-hover:text-clay',
                  )}
                >
                  {item.question}
                </span>
                <ChevronDown
                  className={cx(
                    'size-4 shrink-0 text-faint transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isOpen ? 'rotate-180 text-clay' : 'group-hover:text-ink',
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className="grid transition-[grid-template-rows] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <div className="max-w-[62ch] pb-6 text-[14px] leading-relaxed text-muted">{item.answer}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
