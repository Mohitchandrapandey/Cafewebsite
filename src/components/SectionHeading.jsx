export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', light = false }) {
  return (
    <div className={`mb-12 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? 'text-olive' : 'text-olive'}`}>{eyebrow}</p>
      )}
      <h2 className={`font-serif text-3xl leading-tight sm:text-4xl ${light ? 'text-cream' : 'text-cocoa'}`}>{title}</h2>
      {subtitle && <p className={`mt-4 text-base leading-relaxed ${light ? 'text-cream/70' : 'text-cocoa/70'}`}>{subtitle}</p>}
    </div>
  )
}
