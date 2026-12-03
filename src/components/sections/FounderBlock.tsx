import { motion } from 'framer-motion'
import { useScrollReveal, revealVariants, staggerContainer } from '../../hooks/useScrollReveal'

interface FounderBlockProps {
  bio: string
  credentials?: string[]
}

/* Founder block used on the homepage and the AI Readiness page. */
export default function FounderBlock({
  bio,
  credentials = ['MSc HCI (UCL)', 'Workshopper Master', 'Usability Analyst'],
}: FounderBlockProps) {
  const { ref, isInView } = useScrollReveal()

  return (
    <section ref={ref} className="bg-pearl/50 py-24 md:py-32">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Founder photo */}
          <motion.div variants={revealVariants} className="lg:col-span-4">
            <div className="aspect-square max-w-[320px] mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/srb-profile.png"
                alt="Santhosh RB, Founder, UX Ahead"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Bio */}
          <div className="lg:col-span-8">
            <motion.h2 variants={revealVariants} className="font-display text-display-2 text-dark mb-2">
              Santhosh RB
            </motion.h2>
            <motion.p variants={revealVariants} className="font-body text-2xl font-bold text-accent mb-8">
              Founder, UX Ahead
            </motion.p>
            <motion.p variants={revealVariants} className="font-body text-xl text-shadow leading-relaxed mb-10 max-w-2xl">
              {bio}
            </motion.p>
            <motion.div variants={revealVariants} className="flex flex-wrap gap-4">
              {credentials.map((cred) => (
                <span
                  key={cred}
                  className="px-5 py-3 bg-white rounded-xl border border-cloud font-body font-bold text-sm text-dark uppercase tracking-wider"
                >
                  {cred}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
