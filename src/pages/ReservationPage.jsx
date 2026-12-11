import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck, CheckCircle2, AlertCircle, Users } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { validateReservation } from '../utils/validate'
import { todayISO } from '../utils/format'

const TIME_SLOTS = ['08:00', '09:00', '10:00', '11:00', '12:30', '13:30', '14:30',
  '17:00', '18:00', '19:00', '20:00', '21:00', '22:00']

const initial = { fullName: '', email: '', phone: '', date: '', time: '', guests: '2', requests: '' }

export default function ReservationPage() {
  const { addReservation } = useStore()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [bookingRef, setBookingRef] = useState('')

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const errs = validateReservation(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus('error')
      return
    }
    setStatus('submitting')
    // Simulated latency to exercise the loading state; future phase = POST /api/reservations
    setTimeout(() => {
      try {
        const rec = addReservation(values)
        setBookingRef(rec.id.toUpperCase().slice(0, 10))
        setStatus('success')
        setValues(initial)
      } catch {
        setStatus('error')
      }
    }, 900)
  }

  const field = (k) => errors[k] ? 'input border-red-400 focus:border-red-400 focus:ring-red-100' : 'input'

  return (
    <div className="pt-28 pb-24">
      <div className="container-x max-w-2xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-olive">Book With Us</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Reserve a Table</h1>
          <p className="mx-auto mt-4 max-w-md text-cocoa/70">
            Tell us when, and we'll have the corner table (and the coffee) ready.
          </p>
        </div>

        {status === 'success' ? (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            className="card flex flex-col items-center p-10 text-center">
            <CheckCircle2 size={56} className="mb-4 text-olive" strokeWidth={1.5} />
            <h2 className="font-serif text-2xl">Reservation Received</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cocoa/70">
              Thank you! Our team will confirm your booking by email shortly.
              Please present reference <strong className="text-cocoa">{bookingRef}</strong> on arrival.
            </p>
            <button className="btn-outline mt-8" onClick={() => setStatus('idle')}>Make Another Reservation</button>
          </motion.div>
        ) : (
          <motion.form onSubmit={submit} noValidate className="card space-y-5 p-8 sm:p-10">
            {status === 'error' && (
              <div className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                Please review the highlighted fields and try again.
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="fullName">Full Name *</label>
                <input id="fullName" className={field('fullName')} value={values.fullName} onChange={set('fullName')} placeholder="Aisha Al Mansoori" />
                {errors.fullName && <p className="error-text">{errors.fullName}</p>}
              </div>
              <div>
                <label className="label" htmlFor="email">Email *</label>
                <input id="email" type="email" className={field('email')} value={values.email} onChange={set('email')} placeholder="you@example.com" />
                {errors.email && <p className="error-text">{errors.email}</p>}
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="phone">Phone Number *</label>
                <input id="phone" type="tel" className={field('phone')} value={values.phone} onChange={set('phone')} placeholder="+971 50 123 4567" />
                {errors.phone && <p className="error-text">{errors.phone}</p>}
              </div>
              <div>
                <label className="label" htmlFor="guests">Number of Guests *</label>
                <select id="guests" className={field('guests')} value={values.guests} onChange={set('guests')}>
                  {['1','2','3','4','5','6','7','8','9','10+'].map((g) => <option key={g} value={g}>{g} {g === '1' ? 'Guest' : 'Guests'}</option>)}
                </select>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="date">Date *</label>
                <input id="date" type="date" min={todayISO()} className={field('date')} value={values.date} onChange={set('date')} />
                {errors.date && <p className="error-text">{errors.date}</p>}
              </div>
              <div>
                <label className="label" htmlFor="time">Time *</label>
                <select id="time" className={field('time')} value={values.time} onChange={set('time')}>
                  <option value="">Select a time…</option>
                  {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.time && <p className="error-text">{errors.time}</p>}
              </div>
            </div>
            <div>
              <label className="label" htmlFor="requests">Special Requests</label>
              <textarea id="requests" rows={3} className="input resize-none" value={values.requests}
                onChange={set('requests')} placeholder="Allergies, celebrations, seating preference…" />
            </div>
            <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
              {status === 'submitting' ? (
                <><span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" /> Confirming…</>
              ) : (<><CalendarCheck size={17} /> Confirm Reservation</>)}
            </button>
            <p className="flex items-center justify-center gap-2 text-center text-xs text-cocoa/50">
              <Users size={13} /> Parties larger than 10 — please call us directly.
            </p>
          </motion.form>
        )}
      </div>
    </div>
  )
}
