import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'How We Work', path: '/how-we-work' },
  { label: 'AI Readiness', path: '/ai-readiness' },
  { label: 'Case Studies', path: '/case-studies' },
  { label: 'For Startups', path: '/startups' },
]

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const isDarkHero =
    location.pathname === '/' ||
    location.pathname === '/how-we-work' ||
    location.pathname === '/ai-readiness' ||
    location.pathname === '/case-studies' ||
    location.pathname === '/startups'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const textColor = scrolled || mobileOpen ? 'text-dark' : isDarkHero ? 'text-white' : 'text-dark'
  const logoColor = scrolled || mobileOpen ? 'text-dark' : isDarkHero ? 'text-white' : 'text-dark'

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-[0_1px_0_0_#CEC7D6]'
            : isDarkHero
              ? 'bg-dark'
              : 'bg-white shadow-[0_1px_0_0_#CEC7D6]'
        }`}
      >
        <div className="flex justify-between items-center px-5 md:px-[30px] lg:px-20 h-20 max-w-[1400px] mx-auto">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo-mark.svg" alt="UX Ahead" className="w-7 h-8" />
            <span className={`font-display text-2xl uppercase tracking-tight ${logoColor}`}>
              UX Ahead
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-body font-semibold text-sm tracking-tight transition-colors duration-300 ${
                  location.pathname === link.path
                    ? 'text-accent border-b-2 border-accent pb-1'
                    : `${textColor} hover:text-accent`
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA + Mobile hamburger */}
          <div className="flex items-center gap-4">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book a 30-minute call (opens in new tab)"
              className="hidden lg:inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-xl font-body font-bold text-sm hover:bg-[#b1232a] transition-colors shadow-lg shadow-accent/20"
            >
              Book a Call
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[10px]"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-[2px] transition-all duration-300 ${
                  mobileOpen
                    ? 'rotate-45 translate-y-[6px] bg-dark'
                    : scrolled ? 'bg-dark' : isDarkHero ? 'bg-white' : 'bg-dark'
                }`}
              />
              <span
                className={`block w-6 h-[2px] transition-all duration-300 ${
                  mobileOpen
                    ? '-rotate-45 -translate-y-[6px] bg-dark'
                    : scrolled ? 'bg-dark' : isDarkHero ? 'bg-white' : 'bg-dark'
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  to={link.path}
                  className={`font-display text-4xl uppercase ${
                    location.pathname === link.path ? 'text-accent' : 'text-dark'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-body font-bold text-lg"
              >
                Book a Call
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
