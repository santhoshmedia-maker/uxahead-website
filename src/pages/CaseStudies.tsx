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
      <div className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-tighter mb-8"
          >
            What changed for the teams<br /><span className="text-accent">that worked with us.</span>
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
  const hasBrand = !!study.brandBg
  const lightText = hasBrand && !study.brandTextDark
  const darkText = !hasBrand || study.brandTextDark

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className={`text-left w-full rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group flex flex-col ${
        study.brandBg
          ? 'border-transparent'
          : 'bg-white border border-cloud/30'
      }`}
      style={study.brandBg ? { backgroundColor: study.brandBg } : undefined}
    >
      <div className="p-7 md:p-8 flex flex-col flex-1">
        {/* Row 1: Logo + sector */}
        <div className="flex items-center justify-between gap-4 mb-6">
          {study.logo ? (
            hasBrand ? (
              <div className="bg-white rounded-lg px-3 py-2 shadow-sm">
                <img
                  src={study.logo}
                  alt={study.client}
                  className={`w-auto object-contain opacity-90 ${study.logoClass || 'max-h-[32px] max-w-[100px]'}`}
                />
              </div>
            ) : (
              <img
                src={study.logo}
                alt={study.client}
                className={`w-auto object-contain opacity-90 ${study.logoClass || 'max-h-[40px] max-w-[120px]'}`}
              />
            )
          ) : (
            <span className={`font-body font-bold text-sm ${lightText ? 'text-white' : 'text-dark'}`}>{study.client}</span>
          )}
          <span className={`inline-block px-2.5 py-1 rounded-full font-body font-medium text-[10px] uppercase tracking-wider flex-shrink-0 ${
            lightText
              ? 'bg-white/20 text-white/90'
              : hasBrand && study.brandTextDark
                ? 'bg-dark/15 text-dark/70'
                : hasBrand
                  ? 'bg-white/20 text-white/90'
                  : 'bg-dark/5 text-dark/60'
          }`}>
            {study.sector}
          </span>
        </div>

        {/* Row 2: Title */}
        <h3 className={`font-body text-[17px] font-bold leading-snug mb-auto transition-colors ${
          lightText
            ? 'text-white'
            : darkText
              ? 'text-dark group-hover:text-accent'
              : 'text-dark'
        }`}>
          {study.title}
        </h3>
      </div>

      {/* Bottom: stat bar */}
      <div className={`px-7 md:px-8 py-5 border-t ${
        lightText
          ? 'border-white/15 bg-black/10'
          : hasBrand && study.brandTextDark
            ? 'border-dark/10 bg-dark/5'
            : 'border-cloud/30 bg-pearl/30'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className={`font-display text-2xl leading-none ${
              lightText ? 'text-white' : isStartup ? 'text-dark' : 'text-accent'
            }`}>
              {study.stat}
            </span>
            <span className={`w-px h-5 ${lightText ? 'bg-white/25' : 'bg-dark/15'}`} />
            <p className={`font-body text-xs leading-tight ${lightText ? 'text-white/80' : 'text-dark/70'}`}>{study.statLabel}</p>
          </div>
          <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
            lightText
              ? 'bg-white/20 text-white group-hover:bg-white group-hover:text-dark'
              : 'bg-dark/5 text-dark/40 group-hover:bg-accent group-hover:text-white'
          }`}>
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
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
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20 relative z-10"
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
        <div className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20">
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
