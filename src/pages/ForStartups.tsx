import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal, revealVariants, staggerContainer } from '../hooks/useScrollReveal'
import Button from '../components/ui/Button'

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

/* ─── 1. Hero (Dark) ─── */
function Hero() {
  return (
    <section className="min-h-[85vh] bg-dark text-white pt-32 pb-24 flex items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_30%,#D84042_0%,transparent_50%)]" />
      </div>
      <div className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-tighter mb-8"
          >
            You can build anything now.<br /><span className="text-accent">The question is whether it will work.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-2xl text-slate text-lg md:text-xl space-y-6 mb-16 font-light"
          >
            <p>AI tools and no-code platforms make execution fast. Your prototype can be live in days. But speed does not solve the problem of building the wrong thing.</p>
            <p>The founders who succeed are not the ones who build fastest. <span className="text-white font-medium italic">They are the ones who know what to build before they start.</span></p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <Button label="Book a Growth Call" href={CALENDLY_URL} variant="dark" external />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── 2. What Changes — Vertical timeline (linear, left-aligned) ─── */
function WhatChanges() {
  const { ref, isInView } = useScrollReveal()

  const transformations = [
    {
      num: '01',
      icon: (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path d="M4 28L14 4L20 16L28 8" stroke="#D84042" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="28" cy="8" r="3" fill="#D84042" fillOpacity="0.2" stroke="#D84042" strokeWidth="1.5" />
        </svg>
      ),
      before: 'Building features without knowing which ones matter',
      after: 'You know which features will drive adoption and which are wasting your runway',
    },
    {
      num: '02',
      icon: (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <circle cx="10" cy="12" r="4" stroke="#D84042" strokeWidth="2" />
          <circle cx="22" cy="12" r="4" stroke="#D84042" strokeWidth="2" />
          <circle cx="16" cy="24" r="4" stroke="#D84042" strokeWidth="2" fill="#D84042" fillOpacity="0.15" />
          <path d="M12 15L14 21M20 15L18 21" stroke="#D84042" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      before: 'Founding team debating product direction weekly',
      after: 'Your founding team agrees on product direction instead of debating it weekly',
    },
    {
      num: '03',
      icon: (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="6" width="24" height="20" rx="3" stroke="#D84042" strokeWidth="2" />
          <path d="M4 12H28" stroke="#D84042" strokeWidth="2" />
          <circle cx="26" cy="8" r="5" fill="#D84042" fillOpacity="0.2" stroke="#D84042" strokeWidth="1.5" />
          <path d="M24 8L25.5 9.5L28 7" stroke="#D84042" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      before: 'Onboarding solves the problem you assumed users have',
      after: 'Your onboarding converts because it solves the problem users actually have, not the one you assumed',
    },
    {
      num: '04',
      icon: (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect x="6" y="4" width="20" height="24" rx="2" stroke="#D84042" strokeWidth="2" />
          <path d="M11 10H21M11 14H21M11 18H17" stroke="#D84042" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 22L21 25L27 19" stroke="#D84042" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      before: 'Investors see gut-feel decisions dressed as strategy',
      after: 'Your investors see a product shaped by evidence, not gut feel. That changes the conversation.',
    },
    {
      num: '05',
      icon: (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path d="M8 28V18M16 28V10M24 28V16" stroke="#D84042" strokeWidth="3" strokeLinecap="round" />
          <circle cx="8" cy="14" r="3" fill="#D84042" fillOpacity="0.2" stroke="#D84042" strokeWidth="1.5" />
          <circle cx="16" cy="6" r="3" fill="#D84042" fillOpacity="0.2" stroke="#D84042" strokeWidth="1.5" />
          <circle cx="24" cy="12" r="3" fill="#D84042" fillOpacity="0.2" stroke="#D84042" strokeWidth="1.5" />
        </svg>
      ),
      before: 'Next hire inherits tribal knowledge and opinion-based decisions',
      after: 'Your next hire inherits a product with documented rationale, not tribal knowledge',
    },
  ]

  return (
    <section ref={ref} className="py-32 bg-dark text-white overflow-hidden">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <motion.h2
          variants={revealVariants}
          className="font-display text-4xl md:text-6xl uppercase leading-tight mb-6 max-w-4xl mx-auto text-center"
        >
          After working with us, your startup is in a different position.
        </motion.h2>
        <motion.p variants={revealVariants} className="text-slate text-lg mb-20 max-w-2xl mx-auto text-center">
          Five shifts that change the trajectory of your product.
        </motion.p>

        {/* Linear vertical timeline — always left-aligned */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-5 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent" />

          {transformations.map((item) => (
            <motion.div
              key={item.num}
              variants={revealVariants}
              className="relative pl-16 md:pl-20 pb-20 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-dark border-2 border-accent flex items-center justify-center z-10">
                <span className="font-display text-accent text-sm">{item.num}</span>
              </div>

              {/* Before */}
              <div className="mb-4 bg-white/[0.03] border border-white/10 rounded-lg px-5 py-3">
                <span className="inline-flex items-center gap-2 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate" />
                  <span className="font-body text-[11px] font-bold uppercase tracking-widest text-slate">Before</span>
                </span>
                <p className="font-body text-base text-cloud/80">{item.before}</p>
              </div>

              {/* After (prominent card) */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    {item.icon}
                  </div>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="font-body text-[11px] font-bold uppercase tracking-widest text-accent">After</span>
                  </span>
                </div>
                <p className="font-body text-lg text-white font-semibold leading-snug">{item.after}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Callout quote */}
        <motion.div
          variants={revealVariants}
          className="mt-32 border border-accent/30 rounded-xl p-10 md:p-14 relative overflow-hidden text-center"
        >
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute -top-20 -left-20 w-48 h-48 bg-accent/5 rounded-full blur-[60px] pointer-events-none" />
          <p className="font-body text-xl md:text-2xl text-white leading-relaxed relative z-10 max-w-3xl mx-auto">
            Execution is getting cheaper every month. <span className="text-accent font-bold">The judgement that ensures you build the right thing is getting more valuable.</span>
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── 3. How We Work With Startups (White — split layout) ─── */
function HowWeWorkWithStartups() {
  const { ref, isInView } = useScrollReveal()
  const lines = [
    { bold: 'Quick alignment:', rest: 'a focused session to resolve a specific decision' },
    { bold: 'Concept validation:', rest: 'test whether your idea works before you build it' },
    { bold: 'Ongoing direction:', rest: 'design leadership as your product grows' },
  ]
  return (
    <section ref={ref} className="py-32 bg-white">
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-8 block">HOW WE WORK WITH STARTUPS</motion.span>
            <motion.p variants={revealVariants} className="font-body text-xl text-dark leading-relaxed">
              We start with a conversation about where you are. Some founders need a single session to align their team. Some need a full product validation sprint. Some need ongoing design direction as they scale. We will figure out the right fit together.
            </motion.p>
          </div>
          <div className="lg:col-span-7 space-y-8">
            {lines.map((line, i) => (
              <motion.div key={i} variants={revealVariants} className="border-l-4 border-accent pl-6 py-2">
                <p className="font-body text-lg text-dark leading-relaxed"><span className="font-bold">{line.bold}</span> {line.rest}</p>
              </motion.div>
            ))}
            <motion.p variants={revealVariants} className="font-body text-base text-slate mt-8">
              Pricing depends on scope. Engagements typically start from £1,500 for a session, £5,000 for a sprint. We will discuss what makes sense on the call.
            </motion.p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 4. What Gets Built (Dark — glassmorphism cards) ─── */
function WhatGetsBuilt() {
  const { ref, isInView } = useScrollReveal()
  const deliverables = [
    { icon: '◆', title: 'Products users want to use' },
    { icon: '◎', title: 'Brands that match the product' },
    { icon: '↗', title: 'Websites that convert' },
    { icon: '▣', title: 'Pitch decks investors believe' },
    { icon: '⬡', title: 'Interfaces users can actually use' },
  ]
  return (
    <section ref={ref} className="py-32 bg-dark text-white">
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          <motion.h2 variants={revealVariants} className="font-display text-5xl md:text-7xl leading-none uppercase italic">
            Experienced judgement meets production power.
          </motion.h2>
          <motion.p variants={revealVariants} className="text-xl md:text-2xl font-light opacity-80 leading-relaxed self-end">
            Senior design direction shapes every decision. When you need production delivery, our studio partnership provides it at startup-friendly rates. When your team handles the build, we make sure the direction is clear enough that what gets built is what should get built.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {deliverables.map((item, i) => (
            <motion.div key={i} variants={revealVariants} className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/5 hover:bg-white/10 transition-all duration-300">
              <span className="text-accent text-4xl mb-6 block">{item.icon}</span>
              <h4 className="font-display text-xl uppercase tracking-wider">{item.title}</h4>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 5. Proof (Pearl — three compact cards) ─── */
function ProofSection() {
  const { ref, isInView } = useScrollReveal()
  const results = [
    { client: 'RNTL', url: 'rntl.co', logo: '/logos/RTNL brand-logo.png', logoClass: 'max-h-[40px] max-w-[110px]', title: 'A startup with no product became a live marketplace', body: 'One Discovery Workshop became the product blueprint. Now live across four industries in India.' },
    { client: 'Ippo', url: 'ippo.co', logo: '/logos/ippo-logo.png', logoClass: 'max-h-[40px] max-w-[110px]', title: 'A UI improvement request became a complete product redesign', body: 'Workshop revealed deeper issues the founders had not seen. Web + iOS + Android delivered. UAE.' },
    { client: 'Confidential', url: null, logo: '/logos/Saudi_Vision_2030_logo.svg.png', logoClass: 'max-h-[40px] max-w-[110px]', title: 'A consulting firm gained design capability without hiring', body: 'Ongoing design partner across fintech, AI, and government projects. Riyadh, Saudi Arabia.' },
  ]
  return (
    <section ref={ref} className="py-32 bg-pearl">
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase">WHAT CHANGED FOR FOUNDERS WHO WORKED WITH US</motion.span>
          <motion.div variants={revealVariants}>
            <Link to="/case-studies" className="group text-accent font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all text-sm">
              See full case studies <span className="text-lg">→</span>
            </Link>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.map((item) => (
            <motion.div key={item.client} variants={revealVariants} className="bg-white rounded-2xl p-8 border border-cloud/40 flex flex-col hover:-translate-y-1 transition-transform duration-300">
              <div className="mb-6">
                {item.logo && <img src={item.logo} alt={item.client} className={`w-auto object-contain opacity-90 ${item.logoClass}`} />}
              </div>
              <h3 className="font-body text-lg font-bold text-dark mb-3 leading-snug flex-1">{item.title}</h3>
              <p className="font-body text-sm text-shadow leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 6. Why Founders Choose Us (Dark — editorial split) ─── */
function WhyFounders() {
  const { ref, isInView } = useScrollReveal()
  const reasons = [
    'The people who diagnosed the problem set the direction for the fix. Nothing gets lost in translation.',
    'A designer who understands engineering constraints. We design what can actually be built.',
    'When you need a team to build it, our studio partnership delivers at startup-friendly rates. When you have a team, we make sure they build the right thing.',
    '20+ years of enterprise pattern recognition applied to startup products.',
    'Clear outcomes, predictable pricing, no surprises.',
  ]
  return (
    <section ref={ref} className="py-32 bg-dark text-white overflow-hidden">
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4">
            <motion.h2 variants={revealVariants} className="font-display text-5xl md:text-7xl lg:text-8xl leading-none uppercase italic lg:sticky lg:top-32">
              Why founders choose us
            </motion.h2>
          </div>
          <div className="col-span-12 lg:col-span-8 space-y-20 lg:space-y-24 pt-8 lg:pt-0">
            {reasons.map((reason, i) => (
              <motion.div key={i} variants={revealVariants} className="flex gap-8 md:gap-12 group">
                <span className="font-display text-6xl md:text-7xl text-accent opacity-50 group-hover:opacity-100 transition-opacity duration-500 flex-shrink-0 leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight pt-2">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── AI Readiness pointer (Pearl) ─── */
function AIReadinessBlock() {
  const { ref, isInView } = useScrollReveal()
  return (
    <section ref={ref} className="py-24 md:py-32 bg-pearl">
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20">
        <motion.div variants={revealVariants} className="max-w-3xl mx-auto bg-white rounded-[20px] p-8 md:p-12 border-l-4 border-accent">
          <h2 className="font-display text-display-2 text-dark leading-[0.95] mb-6">
            Deciding where AI belongs before you build?
          </h2>
          <p className="font-body text-xl text-shadow leading-relaxed mb-8">
            The two-week Lite audit gives you a clear AI product direction first.
          </p>
          <Link to="/ai-readiness" className="font-body font-bold text-accent hover:underline inline-flex items-center gap-2">
            See the AI Readiness Audit →
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── 7. Final CTA (Dark) ─── */
function FinalCTA() {
  const { ref, isInView } = useScrollReveal()
  return (
    <section ref={ref} className="py-32 bg-dark text-center relative overflow-hidden border-t border-white/5">
      <div className="absolute -bottom-64 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer} className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20 relative z-10">
        <img src="/logo-mark.svg" alt="" className="w-12 h-14 mx-auto mb-10" />
        <motion.h2 variants={revealVariants} className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-8">
          Let's figure out if you are building the right thing.
        </motion.h2>
        <motion.p variants={revealVariants} className="font-body text-xl text-slate leading-relaxed mb-12 max-w-2xl mx-auto">
          30 minutes about your product. Where you are, what is working, what is not. If we can help, we will tell you exactly how and what it costs. If we cannot, we will tell you that too.
        </motion.p>
        <motion.div variants={revealVariants}>
          <Button label="Book a Growth Call" href={CALENDLY_URL} variant="dark" external />
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── Page ─── */
export default function ForStartups() {
  return (
    <>
      <Helmet>
        <title>Product Design for Funded Startups | UX Ahead</title>
        <meta name="description" content="Senior product design for funded founders. From concept validation to live product. Workshops, diagnostic sprints, and design delivery through our studio partnership. Engagements from £1,500." />
        <link rel="canonical" href="https://www.uxahead.com/startups" />
        <meta property="og:url" content="https://www.uxahead.com/startups" />
        <meta property="og:title" content="Product Design for Funded Startups | UX Ahead" />
        <meta property="og:description" content="Senior product design for funded founders. From concept validation to live product." />
        <meta name="twitter:title" content="Product Design for Funded Startups | UX Ahead" />
        <meta name="twitter:description" content="Senior product design for funded founders. From concept validation to live product." />
      </Helmet>
      <Hero />
      <WhatChanges />
      <HowWeWorkWithStartups />
      <WhatGetsBuilt />
      <ProofSection />
      <WhyFounders />
      <AIReadinessBlock />
      <FinalCTA />
    </>
  )
}
