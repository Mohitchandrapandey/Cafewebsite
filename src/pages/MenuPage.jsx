import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, UtensilsCrossed } from 'lucide-react'
import { CATEGORIES } from '../data/sampleData'
import { useStore } from '../context/StoreContext'
import FoodCard from '../components/FoodCard'
import EmptyState from '../components/EmptyState'
import Spinner from '../components/Spinner'

export default function MenuPage() {
  const { dishes, loading } = useStore()
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    let list = dishes.filter((d) => d.available)
    if (category !== 'All') list = list.filter((d) => d.category === category)
    const q = query.trim().toLowerCase()
    if (q) list = list.filter((d) =>
      d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q))
    return list
  }, [dishes, category, query])

  return (
    <div className="pt-28 pb-24">
      <div className="container-x">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-olive">Our Kitchen</p>
          <h1 className="font-serif text-4xl sm:text-5xl">The Menu</h1>
          <p className="mx-auto mt-4 max-w-xl text-cocoa/70">
            From sunrise breakfasts to midnight desserts — every plate is made to order,
            with ingredients we are proud to name.
          </p>
        </div>

        {/* Search + filters */}
        <div className="mx-auto mb-12 max-w-3xl space-y-5">
          <div className="relative">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cocoa/40" />
            <input
              className="input pl-11"
              placeholder="Search dishes… e.g. truffle, latte, burger"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search dishes"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2.5">
            {['All', ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  category === c ? 'bg-cocoa text-cream shadow-card' : 'bg-white text-cocoa/70 hover:bg-beige'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {loading ? <Spinner label="Preparing the menu…" /> : (
          <>
            {filtered.length === 0 ? (
              <EmptyState icon={UtensilsCrossed} title="No dishes found"
                subtitle="Try a different search term or category — our kitchen has plenty more to offer.">
                <button className="btn-primary" onClick={() => { setQuery(''); setCategory('All') }}>
                  Reset Filters
                </button>
              </EmptyState>
            ) : (
              <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((dish, i) => (
                  <FoodCard key={dish.id} dish={dish} index={i} />
                ))}
              </motion.div>
            )}
            <p className="mt-10 text-center text-sm text-cocoa/50">
              {filtered.length} dish{filtered.length !== 1 ? 'es' : ''} {category !== 'All' && `in ${category}`}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
