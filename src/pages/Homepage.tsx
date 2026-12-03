import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal, revealVariants, staggerContainer } from '../hooks/useScrollReveal'
import Button from '../components/ui/Button'

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

/* ─── Hero ─── */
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
            transition={{ duration: 0.6 }}
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-tighter mb-8"
          >
            Features are shipping.<br /><span className="text-accent">Adoption is not following.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-2xl md:text-4xl font-light text-cloud max-w-3xl mb-12 leading-tight"
          >
            We help teams see what is holding their product back, then fix it.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="max-w-2xl text-slate text-lg md:text-xl space-y-6 mb-16 font-light"
          >
            <p>Your team is working hard. The product is growing. But something is not landing. Users are not doing what you expected. Priorities shift every quarter.</p>
            <p>The features are right. <span className="text-white font-medium italic">The direction might not be.</span></p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button label="Book a 30-min call" href={CALENDLY_URL} variant="dark" external />
            <a
              href="#outcomes"
              className="inline-flex items-center gap-2 font-body font-bold text-base text-white border border-white/20 hover:bg-white/5 px-8 py-4 rounded-xl transition-all duration-300"
            >
              See what changes
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── Trust Bar ─── */
function TrustBar() {
  const brands = [
    { name: 'BP', logo: '/logos/bp-logo.png', cls: 'h-10 md:h-14' },
    { name: 'Maersk', logo: '/logos/Maersk_logo.png', cls: 'h-8 md:h-11' },
    { name: 'Lloyds', logo: '/logos/lloyds.png', cls: 'h-10 md:h-14' },
    { name: 'Santander', logo: '/logos/santander.png', cls: 'h-8 md:h-11' },
    { name: 'HSBC', logo: '/logos/hsbc.png', cls: 'h-9 md:h-12' },
    { name: 'Vodafone', logo: '/logos/vodafone.png', cls: 'h-9 md:h-12' },
    { name: 'Three UK', logo: '/logos/three_uk.png', cls: 'h-10 md:h-14' },
    { name: 'Aviva', logo: '/logos/aviva.png', cls: 'h-8 md:h-11' },
    { name: 'MOD', logo: '/logos/MOD.png', cls: 'h-10 md:h-14' },
  ]
  const { ref, isInView } = useScrollReveal()

  return (
    <section ref={ref} className="bg-white py-16 md:py-20 overflow-hidden">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={revealVariants}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <p className="font-body text-sm font-bold uppercase tracking-widest text-slate text-center mb-12">
          Teams that stopped guessing and started shipping with evidence
        </p>
      </motion.div>
      <div className="relative overflow-hidden">
        <div className="flex animate-marquee items-center">
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <img
              key={`${brand.name}-${i}`}
              src={brand.logo}
              alt={brand.name}
              className={`${brand.cls} w-auto mx-[30px] opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 object-contain flex-shrink-0`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Pain Section ─── */
function PainSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section ref={ref} className="bg-white py-24 md:py-32">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="max-w-4xl mx-auto">
          {/* Heading */}
          <motion.h2
            variants={revealVariants}
            className="font-display text-display-2 leading-[0.95] text-dark mb-16 text-center"
          >
            Why good teams keep building the{' '}
            <span className="text-accent">wrong thing.</span>
          </motion.h2>

          {/* Pain point 1 */}
          <motion.div variants={revealVariants} className="border-l-4 border-accent pl-8 py-2 mb-12">
            <h3 className="font-body text-2xl md:text-3xl font-bold text-dark mb-4">
              You shipped fast but adoption did not follow.
            </h3>
            <p className="font-body text-lg text-shadow leading-relaxed">
              The feature looked right. The team worked hard. But users are not using it, or they are using it wrong, or they are calling support instead. Three months later, you are rebuilding it with a different approach because the first version solved the wrong problem.
            </p>
          </motion.div>

          {/* Pain point 2 */}
          <motion.div variants={revealVariants} className="border-l-4 border-accent pl-8 py-2 mb-16">
            <h3 className="font-body text-2xl md:text-3xl font-bold text-dark mb-4">
              You got advice but nothing changed.
            </h3>
            <p className="font-body text-lg text-shadow leading-relaxed">
              A consultant interviewed your team, disappeared for two weeks, and returned with a slide deck. The recommendations made sense on paper. But nobody implemented them because nobody in the room shaped them. The deck sits in a shared drive. The same problems persist.
            </p>
          </motion.div>

          {/* Quote callout — after pain points */}
          <motion.div
            variants={revealVariants}
            className="bg-pearl p-8 md:p-10 rounded-[20px] text-center"
          >
            <p className="font-body text-lg md:text-xl text-shadow leading-relaxed italic mb-8">
              "What if the people who identified the problem also shaped the solution? What if your team was in the room when the direction was set, so everyone already understood and believed in what was being built?"
            </p>
            <Link
              to="/how-we-work"
              className="font-body font-bold text-accent hover:underline inline-flex items-center gap-2"
            >
              Here is what that looks like in practice →
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Three Outcomes ─── */
function OutcomesSection() {
  const { ref, isInView } = useScrollReveal()

  const outcomes = [
    {
      num: '01',
      title: 'Your team is aligned.',
      subtitle: 'Everyone agrees on what to build and why.',
      body: 'No more stakeholder arguments based on opinion. Your team participated in facilitated sessions where the real issues surfaced. The priorities are theirs, not a consultant\'s. Implementation starts with buy-in already built.',
      link: { text: 'How we get your team there →', href: '/how-we-work' },
    },
    {
      num: '02',
      title: 'Your product improves.',
      subtitle: 'Users complete tasks faster, with fewer errors and less friction.',
      body: 'The changes are based on evidence: where users drop off, where they call support, where they abandon. Not guesswork. Not opinion. Patterns from 15 years of enterprise products, applied to your specific context.',
      link: { text: 'How we get your product there →', href: '/how-we-work' },
    },
    {
      num: '03',
      title: 'Your investment compounds.',
      subtitle: 'You stop rebuilding and start building on what works.',
      body: 'The direction is clear, so each sprint adds to the last instead of undoing it. Design decisions are documented and defensible. New team members can read the rationale and continue without re-arguing every choice.',
      link: { text: 'For funded founders building products →', href: '/startups' },
    },
  ]

  return (
    <section id="outcomes" ref={ref} className="bg-pearl py-24 md:py-40 relative overflow-hidden micro-texture">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20 relative z-10"
      >
        <motion.h2
          variants={revealVariants}
          className="font-display text-display-1 text-dark leading-[0.9] mb-20 max-w-4xl mx-auto text-center"
        >
          After working with us, three things are{' '}
          <span className="text-accent">different.</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Card 01 - left */}
          <motion.div variants={revealVariants} className="lg:col-span-5">
            <OutcomeCard {...outcomes[0]} />
          </motion.div>

          <div className="hidden lg:block lg:col-span-2" />

          {/* Card 02 - right, offset down */}
          <motion.div variants={revealVariants} className="lg:col-span-5 lg:mt-32">
            <OutcomeCard {...outcomes[1]} />
          </motion.div>

          {/* Card 03 - centered */}
          <motion.div variants={revealVariants} className="lg:col-span-6 lg:col-start-4 lg:mt-8">
            <OutcomeCard {...outcomes[2]} centered />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

function OutcomeCard({
  num,
  title,
  subtitle,
  body,
  link,
  centered,
}: {
  num: string
  title: string
  subtitle: string
  body: string
  link: { text: string; href: string }
  centered?: boolean
}) {
  return (
    <div className="bg-white/60 backdrop-blur-[12px] border border-white/30 p-10 md:p-12 rounded-2xl relative group hover:-translate-y-1 transition-all duration-500 shadow-xl shadow-cloud/30">
      <div className={`absolute -top-12 ${centered ? 'left-1/2 -translate-x-1/2' : num === '02' ? '-right-4' : '-left-4'} font-display text-[120px] text-accent/10 select-none group-hover:text-accent/20 transition-colors`}>
        {num}
      </div>
      <div className={`relative z-10 pt-8 ${centered ? 'text-center max-w-xl mx-auto' : ''}`}>
        <h3 className="font-body text-3xl md:text-4xl font-bold text-dark mb-3">{title}</h3>
        <p className="font-body font-bold text-accent text-lg md:text-xl mb-6">{subtitle}</p>
        <p className="font-body text-lg text-shadow leading-relaxed mb-8">{body}</p>
        <Link
          to={link.href}
          className={`font-body font-bold text-dark hover:text-accent inline-flex items-center gap-2 transition-colors ${centered ? '' : ''}`}
        >
          {link.text}
        </Link>
      </div>
    </div>
  )
}

/* ─── Proof Grid ─── */
function ProofGrid() {
  const { ref, isInView } = useScrollReveal()

  const statsRow = [
    { stat: '6 → 1', title: 'Legacy tools became one platform', body: 'Engineers stopped switching between six interfaces. 60% duplication eliminated. Global energy company.', logo: '/logos/bp-logo.png', logoAlt: 'BP', logoClass: 'h-12' },
    { stat: '25%', title: 'More customers served themselves', body: '15% fewer calls. My Account reframed from scripts to tasks. UK telecom.', logo: '/logos/three_uk.png', logoAlt: 'Three UK', logoClass: 'h-14' },
    { stat: '1 → 7', title: 'Solo designer became a governed team', body: 'Pattern library created. Design quality maintained at scale. UK banking group, 2.5 years.', logo: '/logos/lloyds.png', logoAlt: 'Lloyds Banking Group', logoClass: 'h-12' },
  ]

  const textRow = [
    { title: 'A business idea became a live marketplace', body: 'One Discovery Workshop became the product blueprint. Now live across four industries in India.', logo: '/logos/RTNL brand-logo.png', logoAlt: 'RNTL' },
    { title: 'A UI request turned into a complete product redesign', body: 'Workshop revealed deeper issues the founders had not seen. Web + iOS + Android delivered. UAE.', logo: '/logos/ippo-logo.png', logoAlt: 'IPPO' },
    { title: 'A consulting firm gained design capability without hiring', body: 'Ongoing design partner across fintech, AI, and government projects. Riyadh, Saudi Arabia.', logo: '/logos/Saudi_Vision_2030_logo.svg.png', logoAlt: 'Saudi Vision 2030' },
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
            What changed for teams that worked with us.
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

        {/* 3x2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-cloud">
          {statsRow.map((item) => (
            <motion.div key={item.stat} variants={revealVariants} className="bg-white p-8 md:p-10">
              <div className="flex items-center justify-between mb-6">
                <img src={item.logo} alt={item.logoAlt} className={`${item.logoClass || 'h-8'} w-auto opacity-90 object-contain`} />
                <span className="font-display text-3xl text-accent">{item.stat}</span>
              </div>
              <h4 className="font-body font-bold text-lg text-dark mb-2">{item.title}</h4>
              <p className="font-body text-sm text-shadow leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
          {textRow.map((item) => (
            <motion.div key={item.title} variants={revealVariants} className="bg-white p-8 md:p-10">
              <div className="mb-6">
                <img src={item.logo} alt={item.logoAlt} className="h-8 w-auto opacity-90 object-contain" />
              </div>
              <h4 className="font-body font-bold text-lg text-dark mb-2">{item.title}</h4>
              <p className="font-body text-sm text-shadow leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─── Credentials ─── */
function CredentialsSection() {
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
                alt="Santhosh RB — Founder, UX Ahead"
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
              15+ years embedded in enterprise product teams at BP, Maersk, Lloyds, Santander, Three, and Aviva. MSc HCI (UCL). Certified Workshopper Master (AJ&Smart). Every engagement led personally. You work with the person who has done this before, not a junior team.
            </motion.p>
            <motion.div variants={revealVariants} className="flex flex-wrap gap-4">
              {['MSc HCI (UCL)', 'Workshopper Master', 'Usability Analyst'].map((cred) => (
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

/* ─── Three-Path Routing ─── */
function PathRouting() {
  const { ref, isInView } = useScrollReveal()

  const paths = [
    { question: 'Running a startup?', href: '/startups', arrow: '→' },
    { question: 'Leading a product team?', href: '/how-we-work', arrow: '→' },
    { question: 'Want to see our work?', href: '/case-studies', arrow: '→' },
  ]

  return (
    <section ref={ref} className="bg-white py-24 md:py-32">
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
        className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20"
      >
        <div className="max-w-3xl mx-auto divide-y divide-cloud">
          {paths.map((path) => (
            <motion.div key={path.href} variants={revealVariants}>
              <Link
                to={path.href}
                className="flex items-center justify-between py-8 group"
              >
                <span className="font-display text-display-3 text-dark group-hover:text-accent transition-colors">
                  {path.question}
                </span>
                <span className="text-accent text-3xl font-display group-hover:translate-x-2 transition-transform duration-300">
                  {path.arrow}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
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
        <motion.div variants={revealVariants} className="max-w-4xl mx-auto">
          {/* Logo mark */}
          <img src="/logo-mark.svg" alt="" className="w-12 h-14 mx-auto mb-10" />
          <h2 className="font-display text-display-1 text-white mb-8">
            Ready to stop guessing?
          </h2>
          <p className="font-body text-xl md:text-2xl text-white/60 mb-14 leading-relaxed max-w-reading mx-auto">
            30 minutes. We will talk about what is happening in your product and whether your team's effort is going to the right places. No pitch. If it is not a fit, you will know in the first five minutes.
          </p>
          <Button label="Book a 30-min call" href={CALENDLY_URL} variant="accent" external />
        </motion.div>
      </motion.div>
      {/* Ambient glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-1/2 -left-1/4 w-full h-full bg-accent/20 blur-[120px] rounded-full" />
        <div className="absolute -bottom-1/2 -right-1/4 w-full h-full bg-accent/10 blur-[120px] rounded-full" />
      </div>
    </section>
  )
}

/* ─── Homepage ─── */
export default function Homepage() {
  return (
    <>
      <Helmet>
        <title>UX Ahead | Senior Product Design Consultancy for Scale-ups and Startups</title>
        <meta name="description" content="Senior product design leadership for scale-ups and funded startups. 15+ years across BP, Maersk, Lloyds, Santander. Workshops, diagnostic sprints, and fractional design leadership. Based in the UK." />
        <link rel="canonical" href="https://www.uxahead.com/" />
        <meta property="og:url" content="https://www.uxahead.com/" />
        <meta property="og:title" content="UX Ahead | Senior Product Design Consultancy for Scale-ups and Startups" />
        <meta property="og:description" content="Senior product design leadership for scale-ups and funded startups. 15+ years across BP, Maersk, Lloyds, Santander." />
        <meta name="twitter:title" content="UX Ahead | Senior Product Design Consultancy for Scale-ups and Startups" />
        <meta name="twitter:description" content="Senior product design leadership for scale-ups and funded startups." />
        <script type="application/ld+json">{`{
          "@context":"https://schema.org","@type":"ProfessionalService","name":"UX Ahead",
          "description":"Senior product design consultancy for scale-ups and funded startups",
          "url":"https://www.uxahead.com","telephone":"+447411696111","email":"santhosh@uxahead.com",
          "address":{"@type":"PostalAddress","addressLocality":"Taunton","addressCountry":"GB"},
          "founder":{"@type":"Person","name":"Santhosh RB","jobTitle":"Founder and Design Consultant",
          "alumniOf":{"@type":"CollegeOrUniversity","name":"University College London"}},
          "areaServed":["GB","AE","SA","IN"],
          "serviceType":["Product Design Consulting","UX Design","Design Leadership","UX Audit","Discovery Workshops","Fractional Head of Design"],
          "knowsAbout":["Product Design","UX Strategy","Design Systems","Salesforce UX","Enterprise UX","Startup Product Design"]
        }`}</script>
      </Helmet>
      <Hero />
      <TrustBar />
      <PainSection />
      <OutcomesSection />
      <ProofGrid />
      <CredentialsSection />
      <PathRouting />
      <FinalCTA />
    </>
  )
}
