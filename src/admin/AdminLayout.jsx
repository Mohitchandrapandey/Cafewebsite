import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { LayoutDashboard, UtensilsCrossed, CalendarCheck, Images, Settings, ExternalLink, LogOut, Menu as MenuIcon, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'

const nav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/menu', label: 'Menu Management', icon: UtensilsCrossed },
  { to: '/admin/reservations', label: 'Reservations', icon: CalendarCheck },
  { to: '/admin/gallery', label: 'Gallery', icon: Images },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout({ children }) {
  const { settings, reservations } = useStore()
  const [open, setOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const navigate = useNavigate()
  const pending = reservations.filter((r) => r.status === 'pending').length

  async function handleLogout() {
    setLogoutError('')
    try {
      const response = await fetch('/api/admin/logout', { method: 'POST' })
      if (!response.ok) throw new Error('Could not sign out. Please try again.')
      navigate('/admin/login', { replace: true })
    } catch (error) {
      setLogoutError(error.message)
    }
  }

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-cocoa text-cream transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center justify-between border-b border-cream/10 px-6">
          <Link to="/admin" className="font-serif text-xl tracking-wide">{settings.cafeName}</Link>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close sidebar"><X size={22} /></button>
        </div>
        <nav className="space-y-1 p-4">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-olive text-cream' : 'text-cream/70 hover:bg-cream/10 hover:text-cream'}`}>
              <n.icon size={18} />
              {n.label}
              {n.to === '/admin/reservations' && pending > 0 && (
                <span className="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-cocoa">{pending}</span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-cream/10 p-4">
          <Link to="/" className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-cream/70 transition hover:bg-cream/10 hover:text-cream">
            <ExternalLink size={16} /> View Website
          </Link>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-cocoa/50 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-cocoa/10 bg-cream/90 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-4">
            <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open sidebar"><MenuIcon size={24} /></button>
            <p className="text-sm text-cocoa/60">Admin Dashboard</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-cocoa/70 transition hover:text-cocoa">
            <LogOut size={16} /> Sign out
          </button>
        </header>
        {logoutError && <p role="alert" className="px-4 pt-3 text-sm text-red-700 sm:px-8">{logoutError}</p>}
        <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  )
}
