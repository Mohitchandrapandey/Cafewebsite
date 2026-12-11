import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, WheatOff, Leaf, AlertTriangle, ChefHat } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatAED } from '../utils/format'
import DietBadge from '../components/DietBadge'
import FoodCard from '../components/FoodCard'
import EmptyState from '../components/EmptyState'
import Photo from '../components/Photo'

export default function FoodDetailsPage() {
  const { id } = useParams()
  const { getDish, dishes } = useStore()
  const dish = getDish(id)

  if (!dish) return (
    <div className="container-x pt-40 pb-24">
      <EmptyState icon={ChefHat} title="Dish not found" subtitle="This dish may have been removed from the menu.">
        <Link to="/menu" className="btn-primary">Back to Menu</Link>
      </EmptyState>
    </div>
  )

  const related = dishes.filter((d) => d.id !== dish.id && d.category === dish.category && d.available).slice(0, 3)
  const fallback = dishes.filter((d) => d.id !== dish.id && d.available).slice(0, 3)
  const recommended = (related.length ? related : fallback)

  return (
    <div className="pt-28 pb-24">
      <div className="container-x">
        <Link to="/menu" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-cocoa/70 transition hover:text-olive">
          <ArrowLeft size={16} /> Back to Menu
        </Link>

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Photo src={dish.image} alt={dish.name}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card" />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
            className="flex flex-col">
            <div className="mb-4 flex flex-wrap gap-2">
              {(dish.dietary || []).map((d) => <DietBadge key={d} label={d} />)}
            </div>
            <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{dish.name}</h1>
            <p className="mt-3 font-serif text-3xl text-olive">{formatAED(dish.price)}</p>
            <p className="mt-6 leading-relaxed text-cocoa/75">{dish.longDescription || dish.description}</p>

            <div className="mt-8 space-y-5 rounded-3xl bg-white p-7 shadow-card">
              <div>
                <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cocoa/80">
                  <WheatOff size={16} className="text-olive" /> Ingredients
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(dish.ingredients || []).map((ing) => (
                    <span key={ing} className="rounded-full bg-beige/70 px-3 py-1 text-xs text-cocoa/80">{ing}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cocoa/80">
                  <AlertTriangle size={16} className="text-olive" /> Allergens
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(dish.allergens || []).length
                    ? dish.allergens.map((a) => (
                        <span key={a} className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs text-red-700">{a}</span>
                      ))
                    : <span className="text-sm text-cocoa/60">No common allergens.</span>}
                </div>
              </div>
              <div>
                <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cocoa/80">
                  <Leaf size={16} className="text-olive" /> Dietary Information
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(dish.dietary || []).map((d) => <DietBadge key={d} label={d} />)}
                </div>
              </div>
            </div>

            <Link to="/reservation" className="btn-primary mt-8 w-fit">Reserve a Table to Taste It</Link>
          </motion.div>
        </div>

        {/* Recommended */}
        <div className="mt-24">
          <h2 className="mb-10 text-center font-serif text-3xl">You May Also Love</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((d, i) => <FoodCard key={d.id} dish={d} index={i} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
