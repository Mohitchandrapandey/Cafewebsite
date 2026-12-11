import { useMemo, useState } from 'react'
import { CalendarCheck, Check, X, CheckCheck, Mail, Phone } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatDate } from '../utils/format'
import EmptyState from '../components/EmptyState'

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'rejected', label: 'Rejected' },
  { key: 'completed', label: 'Completed' },
]

const STATUS_STYLE = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
  completed: 'bg-olive/20 text-olive',
}

export default function AdminReservationsPage() {
  const { reservations, setReservationStatus } = useStore()
  const [tab, setTab] = useState('all')

  const filtered = useMemo(() =>
    tab === 'all' ? reservations : reservations.filter((r) => r.status === tab), [reservations, tab])

  const Action = ({ icon: Icon, label, onClick, className }) => (
    <button onClick={onClick} title={label} aria-label={label}
      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${className}`}>
      <Icon size={14} /> {label}
    </button>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl">Reservation Management</h1>
        <p className="mt-1 text-sm text-cocoa/60">Review, confirm and complete guest bookings.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition ${tab === t.key ? 'bg-cocoa text-cream' : 'bg-white text-cocoa/60 hover:bg-beige'}`}>
            {t.label}
            {t.key !== 'all' && ` (${reservations.filter((r) => r.status === t.key).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={CalendarCheck} title="Nothing here yet"
          subtitle={tab === 'all' ? 'Reservations made through the website will appear here.' : `No ${tab} reservations at the moment.`} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((r) => (
            <div key={r.id} className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl">{r.fullName}</h3>
                  <p className="mt-1 text-sm text-cocoa/60">
                    {formatDate(r.date)} at {r.time} · {r.guests} {Number(r.guests) === 1 || r.guests === '1' ? 'guest' : 'guests'}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wide ${STATUS_STYLE[r.status]}`}>{r.status}</span>
              </div>
              <div className="mt-4 space-y-1.5 text-sm text-cocoa/70">
                <p className="flex items-center gap-2"><Mail size={14} className="text-olive" /> {r.email}</p>
                <p className="flex items-center gap-2"><Phone size={14} className="text-olive" /> {r.phone}</p>
                {r.requests && <p className="rounded-xl bg-cream p-3 text-xs italic text-cocoa/70">“{r.requests}”</p>}
              </div>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-cocoa/10 pt-4">
                {r.status === 'pending' && (<>
                  <Action icon={Check} label="Confirm" onClick={() => setReservationStatus(r.id, 'confirmed')}
                    className="bg-emerald-600 text-white hover:bg-emerald-700" />
                  <Action icon={X} label="Reject" onClick={() => setReservationStatus(r.id, 'rejected')}
                    className="bg-red-50 text-red-700 hover:bg-red-100" />
                </>)}
                {r.status === 'confirmed' && (
                  <Action icon={CheckCheck} label="Mark Completed" onClick={() => setReservationStatus(r.id, 'completed')}
                    className="bg-olive text-cream hover:bg-olive/90" />
                )}
                {r.status === 'completed' && <p className="text-xs text-cocoa/50">Visit completed ✓</p>}
                {r.status === 'rejected' && <p className="text-xs text-cocoa/50">Rejected — guest should be notified.</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
