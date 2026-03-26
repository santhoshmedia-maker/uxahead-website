import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CALENDLY_URL = 'https://calendly.com/rbsanthosh/30min'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const winHeight = window.innerHeight
      const nearBottom = scrollY + winHeight > docHeight - 600

      setVisible(scrollY > 600 && !nearBottom)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-40 bg-accent text-white font-body font-bold text-sm px-5 py-3 rounded-full shadow-lg shadow-accent/30 hover:bg-[#b1232a] hover:scale-105 transition-all duration-300 flex items-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5 1v2M11 1v2M2 6h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          Book a call
        </motion.a>
      )}
    </AnimatePresence>
  )
}
