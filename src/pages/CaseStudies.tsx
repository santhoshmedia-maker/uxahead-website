import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal, revealVariants, staggerContainer } from '../hooks/useScrollReveal'
import Button from '../components/ui/Button'
import CaseStudyModal from '../components/ui/CaseStudyModal'
import { enterpriseCaseStudies, startupCaseStudies, type CaseStudy } from '../data/caseStudies'

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="min-h-[70vh] bg-dark text-white pt-32 pb-24 flex items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,#D84042_0%,transparent_50%)]" />
      </div>
      <div className="max-w-content mx-auto px-5 md:px-8 relative z-10">
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter mb-8"
          >
            What changed for the teams <span className="text-accent">that worked with us.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-xl md:text-2xl font-light text-slate max-w-3xl leading-relaxed"
          >
            Enterprise product teams, funded startups, and growing businesses. Each came to us with a specific problem. <span className="text-white font-medium italic">Here is what was different after.</span>
          </motion.p>
        </div>
      </div>
    </section>
  )
}

/* ─── Filter Bar ─── */
type Filter = 'all' | 'enterprise' | 'startup'

function FilterBar({ active, onChange }: { active: Filter; onChange: (f: Filter) => void }) {
  const filters: { label: string; value: Filter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Enterprise', value: 'enterprise' },
    { label: 'Startups', value: 'startup' },
  ]

  return (
    <div className="flex gap-3 justify-center mb-12">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          aria-pressed={active === f.value}
          className={`px-6 py-2.5 rounded-full font-body font-bold text-sm transition-all duration-300 ${
            active === f.value
              ? 'bg-dark text-white shadow-lg'
              : 'bg-pearl text-dark hover:bg-cloud'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}

/* ─── Case Study Card ─── */
function CaseStudyCard({ study, onClick }: { study: CaseStudy; onClick: () => void }) {
  const isStartup = study.category === 'startup'

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className="text-left w-full rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-dark/10 transition-all duration-300 group flex flex-col border border-cloud/40 bg-white"
    >
      {/* Top section: sector pill + logo */}
      <div className="px-6 md:px-7 pt-6 md:pt-7">
        <div className="flex items-start justify-between gap-3 mb-5">
          <span className={`inline-block px-2.5 py-1 rounded font-body font-semibold text-[10px] uppercase tracking-wider ${
            isStartup
              ? 'bg-orange/10 text-orange/80'
              : 'bg-pearl text-shadow'
          }`}>
            {study.sector}
          </span>
          {study.logo ? (
            <img
              src={study.logo}
              alt={study.client}
              className={`w-auto object-contain opacity-40 group-hover:opacity-70 transition-opacity ${study.logoClass || 'max-h-[36px] max-w-[100px]'}`}
            />
          ) : null}
        </div>

        {/* Title */}
        <h3 className="font-display text-lg text-dark leading-snug mb-2 group-hover:text-accent transition-colors uppercase">
          {study.title}
        </h3>
      </div>

      {/* Bottom section: stat + label */}
      <div className="mt-auto px-6 md:px-7 pb-6 md:pb-7 pt-5">
        <div className="flex items-end justify-between">
          <div>
            <span className={`font-display text-4xl leading-none block mb-1 ${isStartup ? 'text-orange' : 'text-accent'}`}>
              {study.stat}
            </span>
            <p className="font-body text-xs text-slate uppercase tracking-wider">{study.statLabel}</p>
          </div>
          {/* Expand chevron */}
          <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
            isStartup ? 'bg-orange/10 text-orange' : 'bg-accent/10 text-accent'
          }`}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </motion.button>
  )
}

/* ─── Case Study Grid Section ─── */
function CaseStudySection({
  label,
  intro,
  studies,
  onSelect,
  isStartup = false,
}: {
  label: string
  intro: string
  studies: CaseStudy[]
  onSelect: (s: CaseStudy) => void
  isStartup?: boolean
}) {
  const { ref, isInView } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerContainer}
      className="mb-20"
    >
      <div className="flex items-center gap-4 mb-3">
        <div className={`w-3 h-3 rounded-sm ${isStartup ? 'bg-orange' : 'bg-accent'}`} />
        <motion.h3
          variants={revealVariants}
          className="font-display text-display-3 text-dark uppercase"
        >
          {label}
        </motion.h3>
      </div>
      <motion.p
        variants={revealVariants}
        className="font-body text-lg text-dark/60 mb-10 max-w-3xl"
      >
        {intro}
      </motion.p>

      <AnimatePresence mode="popLayout">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {studies.map((study) => (
            <CaseStudyCard
              key={study.id}
              study={study}
              onClick={() => onSelect(study)}
            />
          ))}
        </div>
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Final CTA ─── */
function FinalCTA() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section ref={ref} className="bg-dark py-24 md:py-32 text-center relative overflow-hidden">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-8 relative z-10"
      >
        <img src="/logo-mark.svg" alt="" className="w-12 h-14 mx-auto mb-10" />
        <motion.h2 variants={revealVariants} className="font-display text-display-2 text-white mb-6">
          Want similar results for your team?
        </motion.h2>
        <motion.p variants={revealVariants} className="font-body text-xl text-cloud leading-relaxed mb-10 max-w-2xl mx-auto">
          30 minutes about your product. We will discuss what you are seeing and whether a structured engagement would help. No pitch.
        </motion.p>
        <motion.div variants={revealVariants}>
          <Button label="Book a 30-min call" href={CALENDLY_URL} variant="dark" external />
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── Page ─── */
export default function CaseStudies() {
  const [filter, setFilter] = useState<Filter>('all')
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null)

  // Lock body scroll when modal open
  useEffect(() => {
    if (selectedStudy) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [selectedStudy])

  const showEnterprise = filter === 'all' || filter === 'enterprise'
  const showStartup = filter === 'all' || filter === 'startup'

  return (
    <>
      <Helmet>
        <title>Case Studies | UX Ahead — Enterprise and Startup Design Results</title>
        <meta name="description" content="17 case studies across enterprise and startup products. Platform consolidation at BP, team scaling at Lloyds, self-service redesign at Three Mobile, and marketplace launches for funded startups." />
        <link rel="canonical" href="https://www.uxahead.com/case-studies" />
        <meta property="og:url" content="https://www.uxahead.com/case-studies" />
        <meta property="og:title" content="Case Studies | UX Ahead — Enterprise and Startup Design Results" />
        <meta property="og:description" content="Platform consolidation at BP, team scaling at Lloyds, self-service redesign at Three Mobile, and marketplace launches for funded startups." />
        <meta name="twitter:title" content="Case Studies | UX Ahead — Enterprise and Startup Design Results" />
        <meta name="twitter:description" content="Platform consolidation at BP, team scaling at Lloyds, and marketplace launches for funded startups." />
      </Helmet>

      <Hero />

      {/* Main content */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-content mx-auto px-5 md:px-8">
          <FilterBar active={filter} onChange={setFilter} />

          <AnimatePresence mode="wait">
            {showEnterprise && (
              <motion.div
                key="enterprise"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <CaseStudySection
                  label="Enterprise"
                  intro="We embed senior design leadership directly in client teams. We sit inside the programme, work alongside product and engineering, and deliver from within."
                  studies={enterpriseCaseStudies}
                  onSelect={setSelectedStudy}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {showStartup && (
              <motion.div
                key="startup"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <CaseStudySection
                  label="Startups and SMEs"
                  intro="Funded startups and growing businesses. Each started with a specific problem. Direction shaped the solution. Execution delivered it."
                  studies={startupCaseStudies}
                  onSelect={setSelectedStudy}
                  isStartup
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <FinalCTA />

      {/* Modal */}
      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </>
  )
}
