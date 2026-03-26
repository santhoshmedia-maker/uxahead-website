interface SectionLabelProps {
  text: string
}

export default function SectionLabel({ text }: SectionLabelProps) {
  return (
    <span className="font-body text-xs font-bold uppercase tracking-[3.2px] text-accent block mb-6">
      {text}
    </span>
  )
}
