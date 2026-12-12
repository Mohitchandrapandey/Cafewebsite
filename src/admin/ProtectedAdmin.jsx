import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function ProtectedAdmin({ children }) {
  const [status, setStatus] = useState('checking')
  const [error, setError] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    let active = true

    async function checkSession() {
      try {
        const response = await fetch('/api/admin/session', {
          cache: 'no-store',
          credentials: 'same-origin',
        })

        if (response.status === 401) {
          navigate('/admin/login', { replace: true, state: { from: location.pathname } })
          return
        }
        if (!response.ok) throw new Error('Could not verify admin access. Please try again.')
        if (active) setStatus('allowed')
      } catch (requestError) {
        if (active) {
          setError(requestError.message)
          setStatus('error')
        }
      }
    }

    checkSession()
    return () => { active = false }
  }, [location.pathname, navigate])

  if (status === 'checking') {
    return <main className="flex min-h-screen items-center justify-center text-cocoa/70">Checking admin access…</main>
  }
  if (status === 'error') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <p role="alert" className="text-cocoa">{error}</p>
        <button className="btn-primary" onClick={() => window.location.reload()}>Retry</button>
      </main>
    )
  }
  return children
}
