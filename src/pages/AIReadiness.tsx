import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal, revealVariants, staggerContainer } from '../hooks/useScrollReveal'
import Button from '../components/ui/Button'
import StatTile from '../components/sections/StatTile'
import Testimonials from '../components/sections/Testimonials'
import FounderBlock from '../components/sections/FounderBlock'
import FAQ from '../components/sections/FAQ'

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

const META_TITLE = 'AI Readiness Audit | UX Ahead'
const META_DESCRIPTION =
  'A four-week, workshop-led AI Readiness Audit for product companies. Find where AI will genuinely improve your product, what it takes to ship it, and what to leave alone.'

/* ─── 1. Hero (Dark) ─── */
function Hero() {
  return (
    <section className="min-h-screen bg-dark text-white pt-32 pb-24 flex items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,#D84042_0%,transparent_50%)]" />
      </div>
      <div className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-8 block"
          >
            AI Readiness Audit · 4 weeks · Fixed fee
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-tighter mb-8"
          >
            AI features are shipping.<br /><span className="text-accent">Adoption is not following.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-xl md:text-3xl font-light text-cloud max-w-3xl mb-12 leading-tight"
          >
            In four weeks, we find where AI will genuinely improve your product, what it takes to ship it, and what to leave alone. Your leadership team shapes the plan, so it gets built.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col sm:flex-row gap-4 mb-8"
          >
            <Button label="Book a 30-min call" href={CALENDLY_URL} variant="dark" external />
            <a
              href="#included"
              className="inline-flex items-center gap-2 font-body font-bold text-base text-white border border-white/20 hover:bg-white/5 px-8 py-4 rounded-xl transition-all duration-300"
            >
              See what's included
            </a>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-body text-sm md:text-base text-slate max-w-2xl"
          >
            Led personally by Santhosh RB. 20+ years of product design in banking, energy, insurance and logistics.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

/* ─── 2. Problem (White) ─── */
function Problem() {
  const { ref, isInView } = useScrollReveal()

  const problems = [
    {
      title: 'You shipped an AI feature. Nobody uses it.',
      body: 'The demo impressed the board. Users ignore it, don\'t trust it, or work around it. Three months later it is quietly switched off.',
    },
    {
      title: 'You have a long list of AI ideas and no way to choose.',
      body: 'Every team has a favourite use case. Priorities shift with each new model release. Nothing ships because nothing is agreed.',
    },
    {
      title: 'You work in a regulated market.',
      body: 'In banking, energy, insurance and health, an AI that gets it wrong is a compliance problem, not just a bug. You need to know the risks before you build.',
    },
  ]

  return (
    <section ref={ref} className="bg-white py-24 md:py-32">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            variants={revealVariants}
            className="font-display text-display-2 leading-[0.95] text-dark mb-16 text-center"
          >
            Why AI roadmaps <span className="text-accent">stall.</span>
          </motion.h2>

          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              variants={revealVariants}
              className={`border-l-4 border-accent pl-8 py-2 ${i === problems.length - 1 ? 'mb-16' : 'mb-12'}`}
            >
              <h3 className="font-body text-2xl md:text-3xl font-bold text-dark mb-4">{p.title}</h3>
              <p className="font-body text-lg text-shadow leading-relaxed">{p.body}</p>
            </motion.div>
          ))}

          <motion.div variants={revealVariants} className="bg-pearl p-8 md:p-10 rounded-[20px] text-center">
            <p className="font-body text-lg md:text-xl text-shadow leading-relaxed italic">
              "The question is not whether to use AI. It is where AI makes your product better for the people using it."
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 3. What We Assess (Pearl) ─── */
function WhatWeAssess() {
  const { ref, isInView } = useScrollReveal()

  const areas = [
    { num: '01', title: 'Opportunity', body: 'Which moments in your customer journeys would AI genuinely improve, and which ideas are AI for its own sake?' },
    { num: '02', title: 'Experience', body: 'How should AI show up for users: trust, explaining what it did, handling errors, and letting a person step in?' },
    { num: '03', title: 'Data and tech', body: 'Do you have the data, tracking and platform to support it, and should you build or buy?' },
    { num: '04', title: 'Organisation', body: 'Who owns AI decisions, how fast can you run experiments, and how will you know it works?' },
    { num: '05', title: 'Risk and governance', body: 'What are the privacy, regulatory and brand risks if the AI gets it wrong?' },
  ]

  return (
    <section ref={ref} className="py-24 md:py-32 bg-pearl">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="mb-16 max-w-3xl mx-auto text-center">
          <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-6 block">
            WHAT WE ASSESS
          </motion.span>
          <motion.h2 variants={revealVariants} className="font-display text-display-2 leading-tight text-dark mb-6">
            Five areas. One honest score for each.
          </motion.h2>
          <motion.p variants={revealVariants} className="font-body text-xl text-shadow leading-relaxed">
            We score your company from 1 to 5 in each area, with the evidence behind every score.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {areas.map((area, i) => (
            <motion.div
              key={area.num}
              variants={revealVariants}
              className={`bg-white rounded-[20px] p-8 lg:p-10 hover:-translate-y-1 transition-transform duration-300 lg:col-span-2 ${
                i === 3 ? 'lg:col-start-2' : ''
              } ${i === 4 ? 'md:col-span-2' : ''}`}
            >
              <span className="font-display text-5xl text-accent/30 block mb-4">{area.num}</span>
              <h3 className="font-display text-3xl text-dark mb-3">{area.title}</h3>
              <p className="font-body text-lg text-shadow leading-relaxed">{area.body}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 4. How It Runs (White) ─── */
function HowItRuns() {
  const { ref, isInView } = useScrollReveal()

  const steps = [
    {
      num: '01',
      title: 'Week 1, listen',
      body: 'Interviews with your CEO, CPO, CTO, data lead and a customer-facing team, plus a walkthrough of the product and its analytics.',
    },
    {
      num: '02',
      title: 'Week 2, map',
      body: 'A facilitated workshop to map your key customer journeys and surface where AI could help, plus a look at what competitors are doing.',
    },
    {
      num: '03',
      title: 'Week 3, score and prioritise',
      body: 'Scores across the five areas, and every opportunity ranked by value, feasibility and risk.',
    },
    {
      num: '04',
      title: 'Week 4, decide',
      body: 'A half-day leadership workshop to agree priorities, owners and the 90-day roadmap.',
    },
  ]

  return (
    <section ref={ref} className="py-32 bg-white overflow-hidden">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="mb-16 max-w-3xl mx-auto text-center">
          <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-6 block">
            HOW IT RUNS
          </motion.span>
          <motion.h2 variants={revealVariants} className="font-display text-display-2 leading-tight text-dark mb-6">
            Four weeks. Your team in the room.
          </motion.h2>
          <motion.p variants={revealVariants} className="font-body text-xl text-shadow leading-relaxed">
            No consultant disappearing for a fortnight and returning with a slide deck. Your people shape the priorities, so there is nothing to sell in later.
          </motion.p>
        </div>

        <div className="space-y-0 max-w-4xl mx-auto">
          {steps.map((step) => (
            <motion.div
              key={step.num}
              variants={revealVariants}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start py-16 border-b border-dark/10 last:border-b-0"
            >
              <div className="md:col-span-2">
                <span className="font-display text-7xl md:text-8xl text-accent/20">{step.num}</span>
              </div>
              <div className="md:col-span-10">
                <h3 className="font-display text-3xl md:text-4xl mb-4 text-dark">{step.title}</h3>
                <p className="text-lg text-dark/70 leading-relaxed">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          variants={revealVariants}
          className="max-w-4xl mx-auto font-body text-sm text-slate border-t border-cloud pt-8"
        >
          Your team's time: interviews in week 1, one workshop in week 2, and a half-day in week 4.
        </motion.p>
      </motion.div>
    </section>
  )
}

/* ─── 5. What You Get (Dark) ─── */
function WhatYouGet() {
  const { ref, isInView } = useScrollReveal()

  const deliverables = [
    { title: 'AI readiness scorecard', body: 'Your score in each of the five areas, with the evidence behind it.' },
    { title: 'Opportunity map', body: 'Every AI idea placed by value against feasibility, so the debate ends.' },
    { title: '90-day roadmap', body: 'Three quick wins, two bigger bets, and what not to do.' },
    { title: 'Experience principles', body: 'How AI should behave in your product so users trust it.' },
  ]

  return (
    <section id="included" ref={ref} className="py-32 bg-dark text-white scroll-mt-20">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="max-w-2xl mb-16">
          <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-6 block">
            WHAT YOU GET
          </motion.span>
          <motion.h2 variants={revealVariants} className="font-display text-display-2">
            What you leave with.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {deliverables.map((item) => (
            <motion.div
              key={item.title}
              variants={revealVariants}
              className="p-10 bg-white rounded-xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border-l-4 border-accent"
            >
              <h3 className="font-display text-3xl text-dark mb-3">{item.title}</h3>
              <p className="font-body text-lg text-shadow leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          variants={revealVariants}
          className="max-w-3xl text-xl md:text-2xl text-slate font-light leading-relaxed"
        >
          Whether your engineers build it, your agency delivers it, or we bring in our studio partners,{' '}
          <span className="text-white font-medium">the direction is clear and the rationale is documented.</span>
        </motion.p>
      </motion.div>
    </section>
  )
}

/* ─── 6. Proof (Pearl) ─── */
function Proof() {
  const { ref, isInView } = useScrollReveal()

  const stats = [
    { stat: '6 → 1', title: 'Legacy tools became one platform', body: '60% duplication eliminated. Global energy company.', logo: '/logos/bp-logo.png', logoAlt: 'BP', logoClass: 'h-12' },
    { stat: '25%', title: 'More customers served themselves', body: '15% fewer calls. UK telecom.', logo: '/logos/three_uk.png', logoAlt: 'Three UK', logoClass: 'h-14' },
    { stat: '1 → 7', title: 'Solo designer became a governed team', body: 'UK banking group, 2.5 years.', logo: '/logos/lloyds.png', logoAlt: 'Lloyds Banking Group', logoClass: 'h-12' },
  ]

  return (
    <section ref={ref} className="bg-pearl py-24 md:py-32">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <motion.h2
            variants={revealVariants}
            className="font-display text-display-2 text-dark max-w-2xl leading-[0.95]"
          >
            Evidence over opinion. <span className="text-accent">Twenty years of it.</span>
          </motion.h2>
          <motion.div variants={revealVariants}>
            <Link
              to="/case-studies"
              className="font-body font-bold text-dark border-b-2 border-accent pb-1 text-lg inline-flex items-center gap-2 hover:text-accent transition-colors whitespace-nowrap"
            >
              See full case studies →
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-cloud">
          {stats.map((item) => (
            <StatTile key={item.stat} {...item} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 7. Who It's For (White) ─── */
function WhoItsFor() {
  const { ref, isInView } = useScrollReveal()

  const audiences = [
    'Product companies whose board is asking for an AI strategy',
    'Teams that shipped an AI feature and are not seeing adoption',
    'Scale-ups in regulated markets that need to know the risks before they build',
    'Funded founders deciding where AI belongs before they build',
  ]

  const routes = [
    { question: 'Running a startup?', href: '/startups', internal: true },
    { question: 'Leading a product team?', href: '#options', internal: false },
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
            WHO IT'S FOR
          </motion.span>
          <div className="space-y-6">
            {audiences.map((text, i) => (
              <motion.div
                key={text}
                variants={revealVariants}
                className="p-8 rounded-xl bg-pearl/30 border-l-[6px] border-accent flex items-start gap-6"
              >
                <span className="font-display text-2xl md:text-3xl text-accent flex-shrink-0 leading-none pt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-display text-xl md:text-2xl uppercase tracking-tight text-dark">{text}</p>
              </motion.div>
            ))}
            <motion.p variants={revealVariants} className="text-slate italic text-xl border-t border-cloud pt-8">
              "If none of these sound like you, the call will be short. No pressure."
            </motion.p>
          </div>

          <div className="mt-16 divide-y divide-cloud">
            {routes.map((route) => {
              const inner = (
                <>
                  <span className="font-display text-display-3 text-dark group-hover:text-accent transition-colors">
                    {route.question}
                  </span>
                  <span className="text-accent text-3xl font-display group-hover:translate-x-2 transition-transform duration-300">
                    →
                  </span>
                </>
              )
              return (
                <motion.div key={route.href} variants={revealVariants}>
                  {route.internal ? (
                    <Link to={route.href} className="flex items-center justify-between py-8 group">
                      {inner}
                    </Link>
                  ) : (
                    <a href={route.href} className="flex items-center justify-between py-8 group">
                      {inner}
                    </a>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── 8. Options (Pearl) ─── */
function Options() {
  const { ref, isInView } = useScrollReveal()

  const options = [
    {
      name: 'Full audit',
      duration: '4 weeks',
      forWho: 'For product companies with several teams and a live AI question from the board',
      scope: 'Covers all five areas, ends with a scorecard, opportunity map and 90-day roadmap',
    },
    {
      name: 'Lite audit, for startups',
      duration: '2 weeks',
      forWho: 'For funded founders and smaller companies',
      scope: 'Focuses on opportunity, experience and risk, and ends with a clear AI product direction before the build starts',
    },
  ]

  return (
    <section id="options" ref={ref} className="py-24 md:py-32 bg-pearl scroll-mt-20">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="mb-16 max-w-3xl mx-auto text-center">
          <motion.span variants={revealVariants} className="text-accent font-bold text-sm tracking-[0.3em] uppercase mb-6 block">
            OPTIONS
          </motion.span>
          <motion.h2 variants={revealVariants} className="font-display text-display-2 leading-tight text-dark">
            Two ways to run it.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {options.map((opt) => (
            <motion.div
              key={opt.name}
              variants={revealVariants}
              className="bg-white rounded-[20px] p-8 lg:p-10 border-t-4 border-accent hover:-translate-y-1 transition-transform duration-300 flex flex-col"
            >
              <h3 className="font-display text-3xl md:text-4xl text-dark mb-2">{opt.name}</h3>
              <p className="font-display text-5xl text-accent mb-8">{opt.duration}</p>
              <ul className="space-y-4">
                {[opt.forWho, opt.scope].map((line) => (
                  <li key={line} className="flex items-start gap-4 font-body text-lg text-shadow leading-relaxed">
                    <span aria-hidden="true" className="mt-3 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.p variants={revealVariants} className="text-center font-body text-lg font-bold text-dark">
          Both are a fixed fee, agreed on the call before we start.
        </motion.p>
      </motion.div>
    </section>
  )
}

/* ─── 10. Final CTA (Dark) ─── */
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
        <motion.h2 variants={revealVariants} className="font-display text-5xl md:text-7xl lg:text-8xl mb-12">
          Ready to find out where AI fits?
        </motion.h2>

        <div className="max-w-3xl mx-auto space-y-8 mb-16">
          <motion.p variants={revealVariants} className="text-xl md:text-2xl text-slate font-light leading-relaxed">
            30 minutes. We will talk about what your board is asking for, what your team is considering, and whether an audit would help.{' '}
            <span className="text-white font-bold underline decoration-accent underline-offset-8">No pitch.</span>{' '}
            If it is not a fit, you will know in the first five minutes.
          </motion.p>
        </div>

        <motion.div variants={revealVariants} className="flex flex-col items-center gap-6">
          <Button label="Book a 30-min call" href={CALENDLY_URL} variant="dark" external />
          <p className="text-accent font-display text-lg tracking-widest">
            2 to 3 engagements at a time to maintain quality.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

const faqItems = [
  {
    question: 'Do we need AI in our product already?',
    answer: 'No. Many companies come to us before they have built anything, to decide where to start.',
  },
  {
    question: 'Will you build it for us?',
    answer: 'The audit ends with a roadmap your team, your agency or our studio partners can deliver. If you want senior design leadership while it is built, we can talk about that.',
  },
  {
    question: "How much of our team's time does it take?",
    answer: 'Interviews in week 1, one workshop in week 2, and a half-day in week 4.',
  },
]

/* ─── Page ─── */
export default function AIReadiness() {
  return (
    <>
      <Helmet>
        <title>{META_TITLE}</title>
        <meta name="description" content={META_DESCRIPTION} />
        <link rel="canonical" href="https://www.uxahead.com/ai-readiness" />
        <meta property="og:url" content="https://www.uxahead.com/ai-readiness" />
        <meta property="og:title" content={META_TITLE} />
        <meta property="og:description" content={META_DESCRIPTION} />
        <meta name="twitter:title" content={META_TITLE} />
        <meta name="twitter:description" content={META_DESCRIPTION} />
      </Helmet>
      <Hero />
      <Problem />
      <WhatWeAssess />
      <HowItRuns />
      <WhatYouGet />
      <Proof />
      <Testimonials heading="What clients say." tone="white" />
      <FounderBlock bio="20+ years embedded in enterprise product teams at BP, Maersk, Lloyds, Santander, Three and Aviva, most of it in regulated sectors where a wrong design decision carries business risk. Every audit is led personally. You work with the person who has done this before, not a junior team." />
      <WhoItsFor />
      <Options />
      <FAQ heading="Questions." items={faqItems} />
      <FinalCTA />
    </>
  )
}
