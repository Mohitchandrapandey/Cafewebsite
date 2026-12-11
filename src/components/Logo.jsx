import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function Logo({ dark = false }) {
  const { settings } = useStore()
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-serif tracking-widest ${dark ? 'border-cream/40 text-cream' : 'border-cocoa/40 text-cocoa'}`}>
        {settings.logoText}
      </span>
      <span className={`font-serif text-xl tracking-wide ${dark ? 'text-cream' : 'text-cocoa'}`}>
        {settings.cafeName}
      </span>
    </Link>
  )
}
