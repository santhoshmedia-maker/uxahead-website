interface BadgeProps {
  text: string
  color?: 'accent' | 'orange' | 'dark'
}

export default function Badge({ text, color = 'accent' }: BadgeProps) {
  const colors = {
    accent: 'bg-accent/10 text-accent',
    orange: 'bg-orange/10 text-orange',
    dark: 'bg-dark/10 text-dark',
  }

  return (
    <span className={`inline-block font-body text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${colors[color]}`}>
      {text}
    </span>
  )
}
