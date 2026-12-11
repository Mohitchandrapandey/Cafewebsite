export default function EmptyState({ icon: Icon, title, subtitle, children }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-cocoa/20 bg-white/60 px-8 py-16 text-center">
      {Icon && <Icon size={40} className="mb-4 text-olive/60" strokeWidth={1.5} />}
      <h3 className="font-serif text-xl text-cocoa">{title}</h3>
      {subtitle && <p className="mt-2 max-w-sm text-sm text-cocoa/60">{subtitle}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  )
}
