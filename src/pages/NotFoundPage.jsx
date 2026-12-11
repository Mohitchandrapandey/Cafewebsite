import { Link } from 'react-router-dom'
import { Coffee } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-28 pb-16 text-center">
      <Coffee size={48} className="mb-6 text-olive" strokeWidth={1.5} />
      <h1 className="font-serif text-6xl">404</h1>
      <p className="mt-4 max-w-sm text-cocoa/70">
        This page seems to have wandered off. Perhaps a fresh espresso will help you find your way back.
      </p>
      <Link to="/" className="btn-primary mt-8">Back to Home</Link>
    </div>
  )
}
