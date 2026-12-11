export default function Spinner({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16" role="status" aria-live="polite">
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-olive/30 border-t-olive" />
      <span className="text-sm text-cocoa/60">{label}</span>
    </div>
  )
}
