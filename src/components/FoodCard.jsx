import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { formatAED } from '../utils/format'
import DietBadge from './DietBadge'
import Photo from './Photo'

export default function FoodCard({ dish, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="card group flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Photo
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {(dish.dietary || []).slice(0, 2).map((d) => <DietBadge key={d} label={d} />)}
        </div>
        {!dish.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-cocoa/60">
            <span className="rounded-full bg-cream px-4 py-1.5 text-xs font-semibold tracking-wider text-cocoa">UNAVAILABLE</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl leading-snug">{dish.name}</h3>
          <span className="whitespace-nowrap font-serif text-lg text-olive">{formatAED(dish.price)}</span>
        </div>
        <p className="mb-5 line-clamp-2 flex-1 text-sm leading-relaxed text-cocoa/70">{dish.description}</p>
        <Link to={`/food/${dish.id}`} className="btn-outline w-fit px-5 py-2 text-xs">View Details</Link>
      </div>
    </motion.article>
  )
}
