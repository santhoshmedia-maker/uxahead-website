import { Link } from 'react-router-dom'

interface ButtonProps {
  label: string
  href?: string
  variant?: 'dark' | 'light' | 'accent'
  onClick?: () => void
  external?: boolean
  size?: 'default' | 'small'
}

export default function Button({
  label,
  href,
  variant = 'dark',
  onClick,
  external,
  size = 'default',
}: ButtonProps) {
  const base =
    size === 'small'
      ? 'inline-flex items-center gap-2 font-body font-bold text-sm px-6 py-2.5'
      : 'inline-flex items-center gap-3 font-body font-bold text-base px-8 py-4'

  const variants = {
    dark: 'bg-dark text-white border-l-4 border-accent rounded-r-[30px] rounded-l-none shadow-[0_10px_20px_rgba(26,14,42,0.3)] hover:scale-[1.02] hover:shadow-[0_14px_28px_rgba(26,14,42,0.35)] transition-all duration-300',
    light: 'bg-white text-dark border-l-4 border-accent rounded-r-[30px] rounded-l-none shadow-[0_10px_20px_rgba(26,14,42,0.15)] hover:scale-[1.02] hover:shadow-[0_14px_28px_rgba(26,14,42,0.2)] transition-all duration-300',
    accent: 'bg-accent text-white rounded-xl hover:bg-[#b1232a] shadow-lg shadow-accent/20 hover:scale-[1.02] transition-all duration-300',
  }

  const className = `${base} ${variants[variant]}`

  const arrow = (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label} {arrow}
      </a>
    )
  }

  if (href) {
    return (
      <Link to={href} className={className}>
        {label} {arrow}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={className}>
      {label} {arrow}
    </button>
  )
}
