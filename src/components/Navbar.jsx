import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LockKeyhole, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const overHero = location.pathname === '/' && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${overHero ? 'bg-transparent' : 'bg-cream/90 shadow-card backdrop-blur-md'}`}>
      <nav className="container-x flex h-20 items-center justify-between">
        <Logo dark={overHero} />
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors hover:text-olive ${overHero ? 'text-cream/90' : 'text-cocoa/80'} ${isActive ? (overHero ? 'text-white underline underline-offset-8' : 'text-cocoa underline underline-offset-8') : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/admin/login" aria-label="Admin sign in" title="Admin sign in"
            className={`transition-colors hover:text-olive ${overHero ? 'text-cream/90' : 'text-cocoa/80'}`}>
            <LockKeyhole size={18} />
          </Link>
          <Link to="/reservation" className={overHero ? 'btn-light' : 'btn-primary'}>
            Reserve a Table
          </Link>
        </div>
        <button
          className={`lg:hidden ${overHero ? 'text-cream' : 'text-cocoa'}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden"
          >
            <div className="mx-4 mb-4 rounded-3xl bg-white p-6 shadow-card">
              <div className="flex flex-col gap-4">
                {links.map((l) => (
                  <NavLink key={l.to} to={l.to}
                    className={({ isActive }) => `text-base font-medium ${isActive ? 'text-olive' : 'text-cocoa'}`}>
                    {l.label}
                  </NavLink>
                ))}
                <Link to="/admin/login" className="flex items-center gap-2 text-base font-medium text-cocoa">
                  <LockKeyhole size={17} /> Admin sign in
                </Link>
                <Link to="/reservation" className="btn-primary mt-2">Reserve a Table</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
