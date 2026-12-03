import { motion } from 'framer-motion'
import { revealVariants } from '../../hooks/useScrollReveal'

export interface StatTileProps {
  stat: string
  title: string
  body: string
  logo: string
  logoAlt: string
  logoClass?: string
}

/* Stat tile used in the homepage proof grid and the AI Readiness proof section. */
export default function StatTile({ stat, title, body, logo, logoAlt, logoClass }: StatTileProps) {
  return (
    <motion.div variants={revealVariants} className="bg-white p-8 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <img src={logo} alt={logoAlt} className={`${logoClass || 'h-8'} w-auto opacity-90 object-contain`} />
        <span className="font-display text-3xl text-accent">{stat}</span>
      </div>
      <h4 className="font-body font-bold text-lg text-dark mb-2">{title}</h4>
      <p className="font-body text-sm text-shadow leading-relaxed">{body}</p>
    </motion.div>
  )
}
