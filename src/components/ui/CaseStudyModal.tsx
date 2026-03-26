import { motion, AnimatePresence } from 'framer-motion'
import type { CaseStudy } from '../../data/caseStudies'

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

interface Props {
  study: CaseStudy | null
  onClose: () => void
}

export default function CaseStudyModal({ study, onClose }: Props) {
  if (!study) return null

  const isStartup = study.category === 'startup'

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
          onClick={onClose}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-dark/90 backdrop-blur-md" />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl grid grid-cols-1 lg:grid-cols-2 z-10"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.key === 'Escape' && onClose()}
          >
            {/* Left half */}
            <div className={`p-8 md:p-12 flex flex-col justify-between min-h-[400px] ${isStartup ? 'bg-gradient-to-br from-dark to-shadow' : 'bg-gradient-to-br from-pearl to-white'}`}>
              {/* Top */}
              <div>
                <span className={`inline-block px-3 py-1 rounded-md font-body font-bold text-xs uppercase tracking-wider mb-4 ${
                  isStartup
                    ? 'bg-orange/15 text-orange'
                    : 'bg-accent/10 text-accent'
                }`}>
                  {study.client}
                </span>
                <p className={`font-body text-xs uppercase tracking-widest mb-6 ${isStartup ? 'text-cloud' : 'text-slate'}`}>
                  {study.sector}
                </p>
                <h2 id="modal-title" className={`font-display text-display-3 leading-tight mb-4 ${isStartup ? 'text-white' : 'text-dark'}`}>
                  {study.title}
                </h2>
                {study.logo && (
                  <img
                    src={study.logo}
                    alt={study.client}
                    className={`h-10 w-auto object-contain mt-4 ${isStartup ? 'opacity-40 brightness-200' : 'opacity-25'}`}
                  />
                )}
              </div>

              {/* Bottom stat */}
              <div className="mt-12">
                <span className={`font-display text-6xl md:text-7xl block mb-2 ${isStartup ? 'text-orange' : 'text-accent'}`}>
                  {study.stat}
                </span>
                <span className={`font-body text-sm uppercase tracking-wider ${isStartup ? 'text-cloud' : 'text-slate'}`}>
                  {study.statLabel}
                </span>
              </div>
            </div>

            {/* Right half */}
            <div className="bg-white p-8 md:p-12 relative">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-pearl hover:bg-cloud flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 2L14 14M14 2L2 14" stroke="#1A0E2A" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>

              {/* Narrative */}
              <p className="font-body text-base text-dark/80 leading-relaxed mb-10 mt-4">
                {study.narrative}
              </p>

              {/* Metadata grid */}
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div>
                  <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-1">Key Outcome</p>
                  <p className="font-body text-sm text-dark font-semibold">{study.keyOutcome}</p>
                </div>
                <div>
                  <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-1">Where</p>
                  <p className="font-body text-sm text-dark font-semibold">{study.where}</p>
                </div>
                {(study.duration || study.platform) && (
                  <div>
                    <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-1">
                      {study.duration ? 'Duration' : 'Platform'}
                    </p>
                    <p className="font-body text-sm text-dark font-semibold">{study.duration || study.platform}</p>
                  </div>
                )}
                {study.liveAt && (
                  <div>
                    <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-1">Live At</p>
                    <a
                      href={`https://${study.liveAt}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm text-accent font-semibold hover:underline"
                    >
                      {study.liveAt} ↗
                    </a>
                  </div>
                )}
                {study.sectors && (
                  <div>
                    <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-1">Sectors</p>
                    <p className="font-body text-sm text-dark font-semibold">{study.sectors}</p>
                  </div>
                )}
              </div>

              {/* CTA */}
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-dark text-white px-6 py-3 rounded-xl font-body font-bold text-sm hover:bg-shadow transition-colors"
              >
                Want to discuss a similar challenge? Book a call →
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
