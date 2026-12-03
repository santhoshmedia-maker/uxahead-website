import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal, revealVariants, staggerContainer } from '../../hooks/useScrollReveal'

export interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  heading?: string
  items: FAQItem[]
  tone?: 'white' | 'pearl'
}

export default function FAQ({ heading = 'Questions.', items, tone = 'white' }: FAQProps) {
  const { ref, isInView } = useScrollReveal()
  const [open, setOpen] = useState<number | null>(0)
  const sectionBg = tone === 'pearl' ? 'bg-pearl' : 'bg-white'

  return (
    <section ref={ref} className={`${sectionBg} py-24 md:py-32`}>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="max-w-3xl mx-auto">
          <motion.h2
            variants={revealVariants}
            className="font-display text-display-2 text-dark leading-[0.95] mb-12 text-center"
          >
            {heading}
          </motion.h2>

          <div className="divide-y divide-cloud border-y border-cloud">
            {items.map((item, i) => {
              const isOpen = open === i
              const panelId = `faq-panel-${i}`
              const buttonId = `faq-button-${i}`
              return (
                <motion.div key={item.question} variants={revealVariants}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-6 py-7 text-left group"
                    >
                      <span className="font-body text-xl md:text-2xl font-bold text-dark group-hover:text-accent transition-colors">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`font-display text-3xl text-accent flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="font-body text-lg text-shadow leading-relaxed pb-8 max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
