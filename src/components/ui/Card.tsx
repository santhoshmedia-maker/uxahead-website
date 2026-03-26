import { motion } from 'framer-motion'
import { revealVariants } from '../../hooks/useScrollReveal'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  variant?: 'white' | 'pearl'
}

export default function Card({ children, className = '', hover = true, variant = 'white' }: CardProps) {
  const bg = variant === 'white' ? 'bg-white' : 'bg-pearl'

  return (
    <motion.div
      variants={revealVariants}
      className={`${bg} rounded-[20px] p-8 lg:p-10 ${
        hover ? 'hover:-translate-y-1 transition-transform duration-300' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}
