import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useScrollReveal, revealVariants, staggerContainer } from '../hooks/useScrollReveal'
import SectionLabel from '../components/ui/SectionLabel'
import Button from '../components/ui/Button'

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

/* ─── Inline SVG Icons ─── */
const icons = {
  compass: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <polygon points="20,8 24,18 20,16 16,18" fill="currentColor" />
      <polygon points="20,32 16,22 20,24 24,22" fill="currentColor" fillOpacity="0.4" />
    </svg>
  ),
  map: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect x="2" y="2" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <path d="M13 30V14L20 10V26L13 30Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15" />
      <path d="M20 10L27 14V30L20 26V10Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  ),
  diagnostic: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect x="2" y="2" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <path d="M12 26L18 16L24 22L30 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18" cy="16" r="2" fill="currentColor" />
      <circle cx="30" cy="12" r="2" fill="currentColor" />
    </svg>
  ),
  advisory: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <path d="M20 10V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 16L20 10L26 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="28" r="2" fill="currentColor" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15" />
      <path d="M20 10L22.5 17H30L24 21.5L26 29L20 24.5L14 29L16 21.5L10 17H17.5L20 10Z" fill="currentColor" />
    </svg>
  ),
  sprint: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <path d="M20 12V20L26 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  flex: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect x="2" y="2" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <path d="M14 14H26M14 20H22M14 26H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect x="10" y="4" width="20" height="32" rx="4" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <circle cx="20" cy="30" r="2" fill="currentColor" />
      <line x1="14" y1="8" x2="26" y2="8" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
  brand: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <path d="M20 10L24 18H16L20 10Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 22H25V28H15V22Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  ),
  web: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect x="4" y="8" width="32" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <line x1="4" y1="14" x2="36" y2="14" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="11" r="1" fill="currentColor" />
      <circle cx="12" cy="11" r="1" fill="currentColor" />
    </svg>
  ),
  dashboard: (
    <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
      <rect x="2" y="2" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
      <rect x="8" y="8" width="10" height="10" rx="2" fill="currentColor" fillOpacity="0.2" />
      <rect x="22" y="8" width="10" height="6" rx="2" fill="currentColor" fillOpacity="0.2" />
      <rect x="8" y="22" width="10" height="6" rx="2" fill="currentColor" fillOpacity="0.2" />
      <rect x="22" y="18" width="10" height="10" rx="2" fill="currentColor" fillOpacity="0.2" />
    </svg>
  ),
}

/* ─── Section Navigator (sticky) ─── */
const sections = [
  { id: 'clarity', step: '01', label: 'Get Clarity', subtitle: 'Find the problem' },
  { id: 'direction', step: '02', label: 'Ongoing Direction', subtitle: 'Lead design consistently' },
  { id: 'delivery', step: '03', label: 'Design Delivery', subtitle: 'Build the product' },
]

function SectionNav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -40% 0px' }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-cloud/50 hidden md:block">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <div className="flex items-center gap-0">
          {sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className={`flex-1 flex items-center gap-4 py-4 px-5 border-b-2 transition-all duration-300 group ${
                active === s.id
                  ? 'border-accent'
                  : 'border-transparent hover:border-cloud'
              }`}
            >
              <span className={`font-display text-2xl transition-colors duration-300 ${
                active === s.id ? 'text-accent' : 'text-cloud group-hover:text-slate'
              }`}>
                {s.step}
              </span>
              <div>
                <p className={`font-body text-sm font-bold transition-colors duration-300 ${
                  active === s.id ? 'text-dark' : 'text-slate group-hover:text-dark'
                }`}>
                  {s.label}
                </p>
                <p className="font-body text-xs text-slate">{s.subtitle}</p>
              </div>
              {i < sections.length - 1 && (
                <svg viewBox="0 0 20 20" className="w-4 h-4 ml-auto text-cloud flex-shrink-0">
                  <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              )}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Best For Badge ─── */
function BestForBadge({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 mt-auto pt-5">
      <div className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full bg-accent/10 flex items-center justify-center">
        <svg viewBox="0 0 16 16" className="w-3 h-3 text-accent">
          <path d="M8 2L10 6L14 6.5L11 9.5L12 14L8 12L4 14L5 9.5L2 6.5L6 6L8 2Z" fill="currentColor" />
        </svg>
      </div>
      <div>
        <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-0.5">Best for</p>
        <p className="font-body text-sm text-dark/70 leading-snug">{text}</p>
      </div>
    </div>
  )
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="bg-dark text-white min-h-[85vh] flex flex-col justify-center pt-24 pb-16 overflow-hidden relative">
      <div className="max-w-content mx-auto px-5 md:px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-accent text-xl tracking-[0.3em] mb-6 block uppercase"
          >
            Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-display text-display-1 leading-[0.9] tracking-tight mb-6"
          >
            Tell us where you are.
            <br />
            <span className="text-accent">We will tell you what changes.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-body text-xl md:text-2xl text-cloud leading-relaxed mb-10 max-w-3xl"
          >
            Whether you need a quick answer to a specific question, ongoing design leadership, or a product designed and built from scratch, every engagement ends with something you can act on and a team more aligned than when we started.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-6"
          >
            {['Precision', 'Clarity', 'Action'].map((word) => (
              <span
                key={word}
                className="flex items-center gap-2 font-body text-sm font-bold uppercase tracking-widest text-cloud/70"
              >
                <img src="/logo-mark.svg" alt="" className="w-3.5 h-4 opacity-60" />
                {word}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Decorative logo mark */}
      <div className="absolute -right-20 bottom-0 opacity-[0.06] pointer-events-none">
        <img src="/logo-mark.svg" alt="" className="w-[400px] h-[400px]" />
      </div>
    </section>
  )
}

/* ─── Get Clarity ─── */
function GetClarity() {
  const { ref, isInView } = useScrollReveal()

  const cards = [
    {
      badge: 'HALF DAY',
      icon: icons.compass,
      title: 'Your team resolves a specific decision',
      body: 'One facilitated session. A decision your leadership team has been debating gets resolved with structure and evidence. You leave with a documented decision and clear next steps. No more going in circles.',
      service: 'Alignment Session',
      bestFor: 'Founding teams needing alignment, or CTOs scoping a design engagement',
    },
    {
      badge: '1 WEEK',
      icon: icons.map,
      title: 'Your team maps the problem and agrees on what to build',
      body: '2-3 facilitated sessions. Your team maps challenges, builds journey maps, and prioritises opportunities together. You walk away with a comprehensive action board your team built and believes in. Implementation starts with buy-in already there.',
      service: 'Discovery Workshop (remote, on Miro)',
      bestFor: 'Teams starting a new product, entering a new market, or stuck on priorities',
    },
    {
      badge: '2-4 WEEKS',
      icon: icons.diagnostic,
      title: 'You know exactly where users struggle and what to fix first',
      body: 'Facilitated workshops with your team plus expert analysis of your product. After 2-4 weeks, you have an evidence-based priority list, a design maturity snapshot, and a recommendations deck your leadership team has already seen and agreed to.',
      service: 'UX Diagnostic Sprint',
      bestFor: 'Scale-ups with a live product and adoption or conversion issues',
    },
  ]

  return (
    <section id="clarity" ref={ref} className="scroll-mt-32 bg-white py-24 md:py-32">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-8"
      >
        {/* Section header with step number */}
        <div className="flex items-start gap-6 mb-16">
          <span className="font-display text-7xl text-accent/10 leading-none hidden md:block">01</span>
          <div>
            <SectionLabel text="GET CLARITY" />
            <motion.h2 variants={revealVariants} className="font-display text-display-2 text-dark mb-4 max-w-3xl">
              Find the real problem. Agree on what to do about it.
            </motion.h2>
            <motion.p variants={revealVariants} className="font-body text-lg text-dark/70 leading-relaxed max-w-3xl">
              You suspect something is wrong but cannot pinpoint it. Or your team disagrees on priorities. Or you are about to invest in a build and want to make sure you are building the right thing.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <motion.div
              key={card.badge}
              variants={revealVariants}
              className="group bg-white rounded-2xl overflow-hidden border border-cloud/60 hover:-translate-y-1 hover:shadow-xl hover:shadow-dark/5 transition-all duration-300 flex flex-col"
            >
              {/* Accent top bar */}
              <div className="h-1 bg-accent" />

              <div className="p-7 md:p-8 flex flex-col flex-1">
                {/* Icon + Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="text-accent group-hover:scale-110 transition-transform duration-300">{card.icon}</div>
                  <span className="px-3 py-1 bg-accent/10 text-accent rounded-md font-body font-bold text-[11px] uppercase tracking-wider">
                    {card.badge}
                  </span>
                </div>

                <h3 className="font-body text-lg font-bold text-dark mb-4 leading-snug">{card.title}</h3>
                <p className="font-body text-[15px] text-dark/70 leading-relaxed mb-6 flex-1">{card.body}</p>

                {/* Service footer */}
                <div className="bg-dark/[0.03] rounded-xl p-4 border border-cloud/40 mb-4">
                  <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-1">Service</p>
                  <p className="font-body text-sm font-bold text-dark">{card.service}</p>
                </div>

                <BestForBadge text={card.bestFor} />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Ongoing Direction ─── */
function OngoingDirection() {
  const { ref, isInView } = useScrollReveal()

  const cards = [
    {
      badge: '1 DAY/WEEK',
      icon: icons.advisory,
      title: 'Your design decisions are consistently strong, 1 day a week',
      body: 'Monthly strategy sessions keep direction clear. Design reviews catch issues before they ship. Your designers get mentorship. Your design system stays governed. Stakeholders are aligned. You get Head of Design judgement without the full-time cost.',
      service: 'Fractional Head of Design: Advisory',
      detail: 'Rolling 3-month engagement.',
      bestFor: 'Scale-ups with designers but no design leader',
      featured: false,
    },
    {
      badge: '2 DAYS/WEEK',
      icon: icons.star,
      title: 'Your team has a design leader in the rhythm of the work',
      body: 'Everything above plus hands-on participation: sprint planning, design reviews, hiring support, active project direction. Your team works with a senior design leader who knows the product, the codebase, and the team dynamics.',
      service: 'Fractional Head of Design: Embedded',
      detail: 'Rolling 3-month engagement.',
      callout: 'A full-time Head of Design costs £100-140K/year. Advisory delivers at roughly a third, Embedded at roughly half.',
      bestFor: 'Teams without a design leader who need someone in the rhythm of the work',
      featured: true,
    },
    {
      badge: '1-2 WEEKS',
      icon: icons.sprint,
      title: 'You get one specific question answered with evidence',
      body: 'Why is onboarding dropping off? Where is the friction in our core flow? Should we rebuild this feature or remove it? A focused teardown of one specific area with a clear, evidence-based answer.',
      service: 'Clarity Sprint',
      bestFor: 'Founders or product leads with a specific question they need answered',
      featured: false,
    },
    {
      badge: 'DAY RATE',
      icon: icons.flex,
      title: 'You get senior UX capability exactly when you need it',
      body: 'Embedded in your product team for a sprint, a design system setup, a heuristic review, or Salesforce/SAP Lightning UX. Flexible, no minimum commitment. Also available for SI partner projects or whitelabel under your brand.',
      service: 'Embedded Design Days',
      bestFor: 'SI partners needing UX capability, or teams with a short-term design need',
      featured: false,
    },
  ]

  return (
    <section id="direction" ref={ref} className="scroll-mt-32 bg-pearl py-24 md:py-32">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-8"
      >
        {/* Section header with step number */}
        <div className="flex items-start gap-6 mb-16">
          <span className="font-display text-7xl text-accent/10 leading-none hidden md:block">02</span>
          <div>
            <SectionLabel text="ONGOING DIRECTION" />
            <motion.h2 variants={revealVariants} className="font-display text-display-2 text-dark mb-4 max-w-3xl">
              Senior design leadership without the full-time hire.
            </motion.h2>
            <motion.p variants={revealVariants} className="font-body text-lg text-dark/70 leading-relaxed max-w-3xl">
              You need someone senior making design decisions consistently, but a full-time Head of Design hire does not make sense yet.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <motion.div
              key={card.badge}
              variants={revealVariants}
              className={`group rounded-2xl overflow-hidden border hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col ${
                card.featured
                  ? 'bg-dark text-white border-dark/20 hover:shadow-dark/20'
                  : 'bg-white border-cloud/60 hover:shadow-dark/5'
              }`}
            >
              {/* Accent top bar */}
              <div className="h-1 bg-accent" />

              <div className="p-7 md:p-8 flex flex-col flex-1">
                {/* Icon + Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`group-hover:scale-110 transition-transform duration-300 ${card.featured ? 'text-accent' : 'text-accent'}`}>
                    {card.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-md font-body font-bold text-[11px] uppercase tracking-wider ${
                    card.featured ? 'bg-accent/20 text-accent' : 'bg-accent/10 text-accent'
                  }`}>
                    {card.badge}
                  </span>
                </div>

                <h3 className={`font-body text-lg font-bold mb-4 leading-snug ${card.featured ? 'text-white' : 'text-dark'}`}>
                  {card.title}
                </h3>
                <p className={`font-body text-[15px] leading-relaxed mb-6 flex-1 ${card.featured ? 'text-cloud' : 'text-dark/70'}`}>
                  {card.body}
                </p>

                {/* Service footer */}
                <div className={`rounded-xl p-4 border mb-4 ${
                  card.featured ? 'bg-white/5 border-white/10' : 'bg-dark/[0.03] border-cloud/40'
                }`}>
                  <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-1">Service</p>
                  <p className={`font-body text-sm font-bold ${card.featured ? 'text-white' : 'text-dark'}`}>{card.service}</p>
                  {card.detail && (
                    <p className={`font-body text-xs mt-0.5 ${card.featured ? 'text-cloud/60' : 'text-dark/50'}`}>{card.detail}</p>
                  )}
                </div>

                {card.callout && (
                  <div className="bg-accent/10 rounded-xl p-4 border-l-4 border-accent mb-4">
                    <p className={`font-body text-sm italic ${card.featured ? 'text-cloud' : 'text-dark/80'}`}>{card.callout}</p>
                  </div>
                )}

                {/* Best For — strong treatment */}
                <div className={`flex items-start gap-3 mt-auto pt-5 ${card.featured ? '' : ''}`}>
                  <div className={`flex-shrink-0 w-5 h-5 mt-0.5 rounded-full flex items-center justify-center ${
                    card.featured ? 'bg-accent/20' : 'bg-accent/10'
                  }`}>
                    <svg viewBox="0 0 16 16" className="w-3 h-3 text-accent">
                      <path d="M8 2L10 6L14 6.5L11 9.5L12 14L8 12L4 14L5 9.5L2 6.5L6 6L8 2Z" fill="currentColor" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-body text-xs font-bold uppercase tracking-wider text-accent mb-0.5">Best for</p>
                    <p className={`font-body text-sm leading-snug ${card.featured ? 'text-cloud/70' : 'text-dark/70'}`}>{card.bestFor}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Design Delivery ─── */
function DesignDelivery() {
  const { ref, isInView } = useScrollReveal()

  const deliverables = [
    {
      icon: icons.mobile,
      title: 'Your product designed for activation and retention',
      body: 'Mobile and web experiences built on validated user flows, not assumptions.',
    },
    {
      icon: icons.brand,
      title: 'Your brand reflecting what your product actually does',
      body: 'Identity, design system, and a credible presence shaped by real user insight.',
    },
    {
      icon: icons.web,
      title: 'Your website converting visitors into customers',
      body: 'Copy and structure driven by evidence about what your users need to see.',
    },
    {
      icon: icons.dashboard,
      title: 'Your complex interfaces simplified for daily use',
      body: 'Dashboards and workflows built through structured analysis, not guesswork.',
    },
  ]

  return (
    <section id="delivery" ref={ref} className="scroll-mt-32 bg-white py-24 md:py-32">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left sticky sidebar */}
          <div className="lg:col-span-5 lg:sticky lg:top-40 lg:self-start">
            <div className="flex items-start gap-6 mb-8">
              <span className="font-display text-7xl text-accent/10 leading-none hidden md:block">03</span>
              <div>
                <SectionLabel text="DESIGN DELIVERY" />
                <motion.h2 variants={revealVariants} className="font-display text-display-2 text-dark mb-6">
                  You need a product that works, not just a design file.
                </motion.h2>
              </div>
            </div>
            <motion.p variants={revealVariants} className="font-body text-lg text-dark/70 leading-relaxed mb-8">
              Senior design direction shapes every decision. Production execution through our studio partnership delivers the built product. You get experienced judgement and a full design team without the overhead of hiring.
            </motion.p>
            <motion.div variants={revealVariants}>
              <Button label="Book a 30-min call" href={CALENDLY_URL} variant="dark" external />
            </motion.div>
          </div>

          {/* Right deliverable cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {deliverables.map((item) => (
              <motion.div
                key={item.title}
                variants={revealVariants}
                className="group bg-pearl/60 rounded-2xl p-7 border-l-4 border-accent hover:-translate-y-1 hover:shadow-lg hover:shadow-dark/5 transition-all duration-300"
              >
                <div className="text-accent mb-5 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h4 className="font-body text-base font-bold text-dark mb-3 leading-snug">{item.title}</h4>
                <p className="font-body text-sm text-dark/60 leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Not Sure CTA ─── */
function NotSureCTA() {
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
          Not sure where to start?
        </motion.h2>
        <motion.p variants={revealVariants} className="font-body text-xl text-cloud leading-relaxed mb-10 max-w-2xl mx-auto">
          That is normal. Most teams begin with a conversation about what they are seeing in their product. We will tell you which engagement makes sense and what it would cost. If none of them fit, we will say so.
        </motion.p>
        <motion.div variants={revealVariants}>
          <Button label="Book a 30-min call" href={CALENDLY_URL} variant="dark" external />
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── Page ─── */
export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services | UX Ahead — Workshops, Sprints, and Fractional Design Leadership</title>
        <meta name="description" content="Whether you need a quick answer, ongoing design leadership, or a product built from scratch, every engagement ends with something you can act on." />
      </Helmet>
      <Hero />
      <SectionNav />
      <GetClarity />
      <OngoingDirection />
      <DesignDelivery />
      <NotSureCTA />
    </>
  )
}
