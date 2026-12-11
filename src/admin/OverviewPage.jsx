import { Link } from 'react-router-dom'
import { UtensilsCrossed, CalendarCheck, TrendingUp, Clock, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatDate } from '../utils/format'
import EmptyState from '../components/EmptyState'
import Photo from '../components/Photo'

const STATUS_STYLE = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
  completed: 'bg-olive/20 text-olive',
}

export default function OverviewPage() {
  const { dishes, reservations } = useStore()
  const popular = dishes.filter((d) => d.popular).slice(0, 5)
  const recent = reservations.slice(0, 5)

  const stats = [
    { label: 'Total Dishes', value: dishes.length, icon: UtensilsCrossed, to: '/admin/menu' },
    { label: 'Total Reservations', value: reservations.length, icon: CalendarCheck, to: '/admin/reservations' },
    { label: 'Pending Requests', value: reservations.filter((r) => r.status === 'pending').length, icon: Clock, to: '/admin/reservations' },
    { label: 'Popular Dishes', value: popular.length, icon: TrendingUp, to: '/admin/menu' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl">Overview</h1>
        <p className="mt-1 text-sm text-cocoa/60">A snapshot of your café today.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="card group flex items-center justify-between p-6 transition hover:shadow-hover">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cocoa/50">{s.label}</p>
              <p className="mt-2 font-serif text-4xl">{s.value}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/10 text-olive transition group-hover:bg-olive group-hover:text-cream">
              <s.icon size={22} />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Recent reservations */}
        <section className="card p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-serif text-xl">Recent Reservations</h2>
            <Link to="/admin/reservations" className="flex items-center gap-1 text-sm font-medium text-olive hover:underline">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState icon={CalendarCheck} title="No reservations yet" subtitle="New bookings from the website will appear here." />
          ) : (
            <ul className="divide-y divide-cocoa/10">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-4 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{r.fullName}</p>
                    <p className="text-xs text-cocoa/60">{formatDate(r.date)} · {r.time} · {r.guests} guests</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wide ${STATUS_STYLE[r.status]}`}>
                    {r.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Popular dishes */}
        <section className="card p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-serif text-xl">Popular Dishes</h2>
            <Link to="/admin/menu" className="flex items-center gap-1 text-sm font-medium text-olive hover:underline">
              Manage <ArrowRight size={14} />
            </Link>
          </div>
          <ul className="divide-y divide-cocoa/10">
            {popular.map((d) => (
              <li key={d.id} className="flex items-center gap-4 py-3">
                <Photo src={d.image} alt={d.name} className="h-12 w-12 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{d.name}</p>
                  <p className="text-xs text-cocoa/60">{d.category}</p>
                </div>
                <span className="font-serif text-olive">AED {d.price}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
