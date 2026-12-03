import { motion } from 'framer-motion'
import { useScrollReveal, revealVariants, staggerContainer } from '../../hooks/useScrollReveal'
import { testimonials } from '../../data/testimonials'

interface TestimonialsProps {
  heading: string
  tone?: 'white' | 'pearl'
}

export default function Testimonials({ heading, tone = 'pearl' }: TestimonialsProps) {
  const { ref, isInView } = useScrollReveal()
  const sectionBg = tone === 'pearl' ? 'bg-pearl' : 'bg-white'
  const cardBg = tone === 'pearl' ? 'bg-white' : 'bg-pearl'

  return (
    <section ref={ref} className={`${sectionBg} py-24 md:py-32`}>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <motion.h2
          variants={revealVariants}
          className="font-display text-display-2 text-dark leading-[0.95] mb-16 text-center"
        >
          {heading}
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={revealVariants}
              className={`${cardBg} rounded-[20px] p-8 lg:p-10 border-l-4 border-accent flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300`}
            >
              <blockquote className="font-body text-lg md:text-xl text-shadow leading-relaxed italic mb-8">
                "{t.quote}"
              </blockquote>
              <figcaption>
                <p className="font-body font-bold text-dark">{t.name}</p>
                <p className="font-body text-sm text-slate">
                  {t.role}, {t.company}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
