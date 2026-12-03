import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingCTA from './components/layout/FloatingCTA'
import ScrollToTop from './hooks/ScrollToTop'

const Homepage = lazy(() => import('./pages/Homepage'))
const HowWeWork = lazy(() => import('./pages/HowWeWork'))
const AIReadiness = lazy(() => import('./pages/AIReadiness'))
const CaseStudies = lazy(() => import('./pages/CaseStudies'))
const ForStartups = lazy(() => import('./pages/ForStartups'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  const location = useLocation()

  return (
    <div className="max-w-[1920px] mx-auto overflow-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:outline-none"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-dark" />}>
        <AnimatePresence mode="wait">
          <motion.main
            id="main"
            key={location.pathname}
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Homepage />} />
              <Route path="/how-we-work" element={<HowWeWork />} />
              <Route path="/ai-readiness" element={<AIReadiness />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/startups" element={<ForStartups />} />
              <Route path="/services" element={<Navigate to="/how-we-work" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
      </Suspense>
      <Footer />
      <FloatingCTA />
    </div>
  )
}

export default App
