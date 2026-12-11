import { useMemo, useState } from 'react'
import { Plus, Pencil, Trash2, Search, UtensilsCrossed } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { CATEGORIES } from '../data/sampleData'
import DishFormModal from './DishFormModal'
import EmptyState from '../components/EmptyState'
import Photo from '../components/Photo'

export default function AdminMenuPage() {
  const { dishes, deleteDish } = useStore()
  const [modal, setModal] = useState(null) // 'new' | dish object | null
  const [confirmId, setConfirmId] = useState(null)
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = useMemo(() => dishes.filter((d) =>
    (cat === 'All' || d.category === cat) && d.name.toLowerCase().includes(query.toLowerCase())
  ), [dishes, query, cat])

  const handleDelete = (id) => { deleteDish(id); setConfirmId(null) }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl">Menu Management</h1>
          <p className="mt-1 text-sm text-cocoa/60">Add, edit and curate the dishes on your website — no code required.</p>
        </div>
        <button className="btn-primary" onClick={() => setModal('new')}><Plus size={16} /> Add Dish</button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-cocoa/40" />
          <input className="input pl-10 py-2.5" placeholder="Search dishes…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', ...CATEGORIES].map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${cat === c ? 'bg-cocoa text-cream' : 'bg-white text-cocoa/60 hover:bg-beige'}`}>{c}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={UtensilsCrossed} title="No dishes found" subtitle="Adjust your filters or add a new dish to the menu.">
          <button className="btn-primary" onClick={() => setModal('new')}><Plus size={16} /> Add Dish</button>
        </EmptyState>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-cocoa/10 bg-beige/50 text-xs uppercase tracking-wider text-cocoa/60">
                  <th className="px-6 py-4">Dish</th>
                  <th className="px-4 py-4">Category</th>
                  <th className="px-4 py-4">Price</th>
                  <th className="px-4 py-4">Dietary</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cocoa/10">
                {filtered.map((d) => (
                  <tr key={d.id} className="transition hover:bg-cream/70">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <Photo src={d.image} alt={d.name} className="h-11 w-11 shrink-0 rounded-xl object-cover" />
                        <div>
                          <p className="font-medium">{d.name}</p>
                          {d.popular && <span className="text-[10px] font-semibold uppercase tracking-wide text-olive">★ Popular</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-cocoa/70">{d.category}</td>
                    <td className="px-4 py-3 font-serif text-olive">AED {d.price}</td>
                    <td className="px-4 py-3 text-xs text-cocoa/60">{(d.dietary || []).join(', ') || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase ${d.available ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                        {d.available ? 'Available' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setModal(d)} className="rounded-lg p-2 text-cocoa/60 transition hover:bg-olive/10 hover:text-olive" aria-label={`Edit ${d.name}`}>
                          <Pencil size={16} />
                        </button>
                        {confirmId === d.id ? (
                          <button onClick={() => handleDelete(d.id)} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white">Confirm</button>
                        ) : (
                          <button onClick={() => setConfirmId(d.id)} className="rounded-lg p-2 text-cocoa/60 transition hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${d.name}`}>
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modal && <DishFormModal dish={modal === 'new' ? null : modal} onClose={() => setModal(null)} />}
    </div>
  )
}
