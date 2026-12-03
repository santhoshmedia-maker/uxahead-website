import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal, revealVariants, staggerContainer } from '../hooks/useScrollReveal'
import Button from '../components/ui/Button'

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

/* ─── 1. Hero (Dark) ─── */
function Hero() {
  return (
    <section className="min-h-screen bg-dark text-white pt-32 pb-24 flex items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,#D84042_0%,transparent_50%)]" />
      </div>
      <div className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-tighter mb-12"
          >
            Your product is growing.<br /><span className="text-accent">But something is quietly holding it back.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-2xl text-slate text-lg md:text-xl space-y-6 mb-16 font-light"
          >
            <p>You have probably tried a few things already. Internal reviews. Maybe an outside perspective. The problem keeps coming back because the diagnosis was never quite right, or the fix never quite got implemented.</p>
            <p><span className="text-white font-medium italic">That is what we focus on.</span></p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button label="Book a 30-min call" href={CALENDLY_URL} variant="dark" external />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── 2. What We Do About It (White) ─── */
function WhatWeDo() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section ref={ref} className="py-32 bg-white">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
      >
        <div className="lg:col-span-7">
          <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-8 block">
            WHAT WE DO ABOUT IT
          </motion.span>
          <motion.h2 variants={revealVariants} className="font-display text-display-2 leading-none mb-10 text-dark">
            We work alongside your team, not instead of them.
          </motion.h2>
          <motion.div variants={revealVariants} className="space-y-8 text-xl text-shadow font-light leading-relaxed">
            <p>
              We run structured sessions with your people to surface the real issues, layer 20+ years of enterprise pattern recognition on top, then set the direction so the right thing gets built. No slide deck that gets filed.{' '}
              <span className="font-bold text-dark">Whether your team builds it, your agency builds it, or we bring in our studio partners, the direction is clear and the rationale is documented.</span>
            </p>
            <div className="p-8 bg-pearl/50 rounded-xl border-l-4 border-accent">
              <p className="text-lg">
                20+ years of senior design leadership across enterprise products at{' '}
                <span className="text-accent font-semibold">BP, Maersk, Lloyds, Santander, Three, and Aviva.</span>{' '}
                MSc Human-Computer Interaction (UCL). <span className="font-bold">Certified Workshopper Master (AJ&Smart).</span>
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div variants={revealVariants} className="lg:col-span-5 relative">
          <div className="aspect-square bg-pearl rounded-2xl overflow-hidden shadow-inner">
            <img
              src="/workshop-team.jpg"
              alt="Team collaboration session"
              className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80 hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── 3. What Typically Happens (Pearl) ─── */
function WhatTypicallyHappens() {
  const { ref, isInView } = useScrollReveal()

  const steps = [
    {
      num: '01',
      title: 'We find out where the friction is.',
      body: 'Your team participates in facilitated sessions. We map where users struggle, where internal assumptions conflict, and where effort is going to the wrong places. Your people shape the priorities, so there is nothing to sell in later.',
    },
    {
      num: '02',
      title: 'The direction becomes the plan.',
      body: 'The analysis turns into specific, prioritised recommendations your team can act on. Whether your engineers build it, your agency delivers it, or we bring in our studio partners, the direction is clear. Nothing gets lost between strategy and execution.',
    },
    {
      num: '03',
      title: 'Your team keeps the capability.',
      body: 'The rationale behind every design choice is captured. Your team starts spotting experience friction earlier on their own. The judgement we bring stays with your organisation after we leave.',
    },
  ]

  return (
    <section ref={ref} className="py-32 bg-pearl overflow-hidden">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="mb-24 max-w-3xl mx-auto text-center">
          <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-6 block">
            WHAT TYPICALLY HAPPENS
          </motion.span>
          <motion.h2 variants={revealVariants} className="font-display text-display-2 leading-tight">
            Every engagement is different. But the pattern is consistent.
          </motion.h2>
        </div>

        <div className="space-y-0 max-w-4xl mx-auto">
          {steps.map((step) => (
            <motion.div
              key={step.num}
              variants={revealVariants}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start py-16 border-b border-dark/10 last:border-b-0"
            >
              {/* Number */}
              <div className="md:col-span-2">
                <span className="font-display text-7xl md:text-8xl text-accent/20">{step.num}</span>
              </div>

              {/* Content */}
              <div className="md:col-span-10">
                <h3 className="font-display text-3xl md:text-4xl mb-4 text-dark">{step.title}</h3>
                <p className="text-lg text-dark/70 leading-relaxed">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 4. Who This Is For (White) ─── */
function WhoThisIsFor() {
  const { ref, isInView } = useScrollReveal()

  const audiences = [
    { icon: '📈', text: 'Teams that have been shipping but are not seeing the impact they expected' },
    { icon: '👥', text: 'Leadership groups where product decisions keep getting revisited' },
    { icon: '✓', text: 'Founders about to invest in a build who want to be sure it is the right one' },
  ]

  return (
    <section ref={ref} className="py-32 bg-white">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="max-w-4xl mx-auto">
          <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-10 block text-center">
            WHO THIS IS FOR
          </motion.span>
          <div className="space-y-6">
            {audiences.map((item, i) => (
              <motion.div
                key={i}
                variants={revealVariants}
                className="p-8 rounded-xl bg-pearl/30 border-l-[6px] border-accent flex items-start gap-6"
              >
                <span className="text-3xl flex-shrink-0">{item.icon}</span>
                <p className="font-display text-xl md:text-2xl uppercase tracking-tight text-dark">{item.text}</p>
              </motion.div>
            ))}
            <motion.p
              variants={revealVariants}
              className="text-slate italic text-xl border-t border-cloud pt-8"
            >
              "If none of these sound like you, the call will be short. No pressure."
            </motion.p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 5. The Proof (Dark) ─── */
function ProofStats() {
  const { ref, isInView } = useScrollReveal()

  const stats = [
    { stat: '6 → 1', title: 'Legacy tools became one platform', body: '60% duplication eliminated. Global energy company.', logo: '/logos/bp-logo.png', logoAlt: 'BP', logoClass: 'h-12' },
    { stat: '12WK', title: 'New market segment opened with purpose-built product', body: 'Concept to validated prototype. Global logistics company.', logo: '/logos/Maersk_logo.png', logoAlt: 'Maersk', logoClass: 'h-8' },
    { stat: '25%', title: 'More customers served themselves', body: '15% fewer calls. UK telecom.', logo: '/logos/three_uk.png', logoAlt: 'Three UK', logoClass: 'h-14' },
    { stat: '20%', title: 'Faster payment transactions', body: '30% of steps served no purpose. UK bank.', logo: '/logos/santander.png', logoAlt: 'Santander', logoClass: 'h-8' },
  ]

  return (
    <section ref={ref} className="py-32 bg-dark text-white">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-6 block">
              THE PROOF
            </motion.span>
            <motion.h2 variants={revealVariants} className="font-display text-display-2">
              The proof is in the outcomes.
            </motion.h2>
          </div>
          <motion.div variants={revealVariants}>
            <Link
              to="/case-studies"
              className="group text-accent font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all"
            >
              See full case studies
              <span className="text-xl">→</span>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item) => (
            <motion.div
              key={item.stat + item.title}
              variants={revealVariants}
              className="p-10 bg-white rounded-xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <img src={item.logo} alt={item.logoAlt} className={`${item.logoClass || 'h-8'} w-auto opacity-90 object-contain`} />
                <span className="font-display text-3xl text-accent">{item.stat}</span>
              </div>
              <div className="font-body font-bold text-lg mb-2 text-dark">{item.title}</div>
              <div className="text-slate text-sm leading-relaxed">{item.body}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 6. How It Starts (Pearl) ─── */
function HowItStarts() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section ref={ref} className="py-32 bg-pearl text-center">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-4xl mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-10 block">
          HOW IT STARTS
        </motion.span>
        <motion.p
          variants={revealVariants}
          className="text-3xl md:text-5xl font-light text-dark leading-snug"
        >
          It starts with a 30-minute conversation. We will discuss what you are seeing in your product, whether a structured engagement would help, and if so, what kind.{' '}
          <span className="font-bold text-accent uppercase font-display">No pitch.</span>
        </motion.p>
      </motion.div>
    </section>
  )
}

/* ─── 7. Credentials (White) ─── */
function Credentials() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section ref={ref} className="py-24 bg-white border-y border-cloud">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <motion.div variants={revealVariants} className="flex flex-col lg:flex-row gap-16 items-center mb-16">
          <div className="w-48 h-48 rounded-full overflow-hidden flex-shrink-0 grayscale">
            <img
              src="/srb-profile.png"
              alt="Santhosh RB"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-display text-4xl mb-4 text-dark">Santhosh RB</h3>
            <p className="text-xl text-shadow max-w-2xl mb-6">
              Every engagement led personally by someone who has done this before. 20+ years across enterprise products at BP, Maersk, Lloyds, Santander, and Aviva.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Certified Workshopper Master', 'MSc HCI (UCL)', 'Usability Analyst'].map((cred) => (
                <span
                  key={cred}
                  className="px-4 py-1 bg-pearl rounded-full text-xs font-bold uppercase tracking-wider text-dark"
                >
                  {cred}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={revealVariants}
          className="flex flex-wrap justify-between items-center gap-8 opacity-40 grayscale"
        >
          {[
            { name: 'BP', logo: '/logos/bp-logo.png' },
            { name: 'Maersk', logo: '/logos/Maersk_logo.png' },
            { name: 'Lloyds', logo: '/logos/lloyds.png' },
            { name: 'Santander', logo: '/logos/santander.png' },
            { name: 'Aviva', logo: '/logos/aviva.png' },
          ].map((cl) => (
            <img key={cl.name} src={cl.logo} alt={cl.name} className="h-10 w-auto object-contain" />
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── 8. Final CTA (Dark) ─── */
function FinalCTA() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section ref={ref} className="py-32 bg-dark text-white relative overflow-hidden">
      <div className="absolute -bottom-64 -right-64 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-5xl mx-auto px-5 md:px-[30px] lg:px-20 relative z-10 text-center"
      >
        <motion.h2
          variants={revealVariants}
          className="font-display text-5xl md:text-7xl lg:text-8xl mb-12"
        >
          Let's talk about your product.
        </motion.h2>

        <div className="max-w-3xl mx-auto space-y-8 mb-16">
          <motion.p
            variants={revealVariants}
            className="text-xl md:text-2xl text-slate font-light leading-relaxed"
          >
            30 minutes about what you are seeing: where users struggle, where your team disagrees, where effort is not translating into results.{' '}
            <span className="text-white font-bold underline decoration-accent underline-offset-8">No pitch.</span>{' '}
            If a structured engagement would help, we will tell you what kind and what it would cost.
          </motion.p>
        </div>

        <motion.div variants={revealVariants} className="flex flex-col items-center gap-6">
          <Button label="Book a 30-min call" href={CALENDLY_URL} variant="dark" external />
          <p className="text-accent font-display text-lg tracking-widest">
            2-3 engagements at a time to maintain quality.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── Page ─── */
export default function HowWeWork() {
  return (
    <>
      <Helmet>
        <title>How We Work | UX Ahead — Product Design That Gets Implemented</title>
        <meta name="description" content="We work alongside your team to find where users struggle, then design and build the fix. Facilitated workshops, expert analysis, and production delivery. Results at BP, Maersk, Lloyds, Santander." />
        <link rel="canonical" href="https://www.uxahead.com/how-we-work" />
        <meta property="og:url" content="https://www.uxahead.com/how-we-work" />
        <meta property="og:title" content="How We Work | UX Ahead — Product Design That Gets Implemented" />
        <meta property="og:description" content="We work alongside your team to find where users struggle, then design and build the fix." />
        <meta name="twitter:title" content="How We Work | UX Ahead — Product Design That Gets Implemented" />
        <meta name="twitter:description" content="We work alongside your team to find where users struggle, then design and build the fix." />
      </Helmet>
      <Hero />
      <WhatWeDo />
      <WhatTypicallyHappens />
      <WhoThisIsFor />
      <ProofStats />
      <HowItStarts />
      <Credentials />
      <FinalCTA />
    </>
  )
}
