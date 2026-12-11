import { useMemo, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Images, Plus } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import EmptyState from '../components/EmptyState'
import Photo from '../components/Photo'

const FILTERS = ['All', 'Food', 'Coffee', 'Interior', 'Desserts', 'Moments']

export default function GalleryPage() {
  const { gallery } = useStore()
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const images = useMemo(() =>
    filter === 'All' ? gallery : gallery.filter((g) => g.category === filter), [gallery, filter])

  const next = useCallback(() => {
    setLightbox((cur) => cur === null ? null : (cur + 1) % images.length)
  }, [images.length])
  const prev = useCallback(() => {
    setLightbox((cur) => cur === null ? null : (cur - 1 + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [lightbox, next, prev])

  return (
    <div className="pt-28 pb-24">
      <div className="container-x">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-olive">Captured Moments</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Gallery</h1>
          <p className="mx-auto mt-4 max-w-xl text-cocoa/70">
            Food, coffee, interiors and the small moments that make Amara feel like home.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => { setFilter(f); setLightbox(null) }}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                filter === f ? 'bg-cocoa text-cream shadow-card' : 'bg-white text-cocoa/70 hover:bg-beige'}`}>
              {f}
            </button>
          ))}
        </div>

        {images.length === 0 ? (
          <EmptyState icon={Images} title="No photos in this collection yet"
            subtitle="New moments are added often — check back soon or explore another category." />
        ) : (
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [column-fill:_balance]">
            {images.map((g, i) => (
              <motion.button key={g.id} layout
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
                onClick={() => setLightbox(i)}
                className="group relative mb-4 block w-full overflow-hidden rounded-2xl break-inside-avoid">
                <Photo src={g.image} alt={g.title} loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-cocoa/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="p-4 text-left font-serif text-lg text-cream">{g.title}</p>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {lightbox !== null && images[lightbox] && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-cocoa/95 p-4 sm:p-10"
              onClick={() => setLightbox(null)}>
              <button className="absolute right-5 top-5 text-cream/80 hover:text-cream" aria-label="Close" onClick={() => setLightbox(null)}>
                <X size={32} />
              </button>
              <button className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-cream/10 p-3 text-cream hover:bg-cream/20"
                aria-label="Previous" onClick={(e) => { e.stopPropagation(); prev() }}>
                <ChevronLeft size={24} />
              </button>
              <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-cream/10 p-3 text-cream hover:bg-cream/20"
                aria-label="Next" onClick={(e) => { e.stopPropagation(); next() }}>
                <ChevronRight size={24} />
              </button>
              <motion.figure key={images[lightbox].id}
                initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="max-h-full" onClick={(e) => e.stopPropagation()}>
                <Photo src={images[lightbox].image} alt={images[lightbox].title}
                  className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain" />
                <figcaption className="mt-4 text-center font-serif text-xl text-cream">
                  {images[lightbox].title}
                  <span className="ml-3 text-xs uppercase tracking-widest text-cream/50">
                    {lightbox + 1} / {images.length}
                  </span>
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
