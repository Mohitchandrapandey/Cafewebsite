import { useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function AdminLoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      })

      if (!response.ok) {
        const result = await response.json().catch(() => ({}))
        throw new Error(result.error || 'Unable to sign in. Please try again.')
      }

      const from = location.state?.from
      const destination = typeof from === 'string' && from.startsWith('/admin/') && from !== '/admin/login'
        ? from
        : '/admin'
      navigate(destination, { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-card sm:p-10">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-olive/10 text-olive">
          <LockKeyhole size={22} />
        </div>
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-olive">Café Amara</p>
        <h1 className="mb-2 font-serif text-3xl text-cocoa">Admin sign in</h1>
        <p className="mb-8 text-sm text-cocoa/60">Enter your admin password to continue.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block text-sm font-medium text-cocoa" htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="input w-full"
          />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={submitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <Link to="/" className="mt-6 inline-block text-sm text-cocoa/60 transition hover:text-cocoa">
          Back to website
        </Link>
      </section>
    </main>
  )
}
