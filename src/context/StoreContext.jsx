import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { seedDishes, seedGallery, seedReviews, defaultSettings } from '../data/sampleData'
import { uid } from '../utils/format'

/**
 * Global store with localStorage persistence.
 * Future phase (FastAPI + PostgreSQL): replace each load/persist pair with
 * fetch calls — the data shapes are already database-row friendly.
 */
const KEYS = {
  dishes: 'amara_dishes',
  reservations: 'amara_reservations',
  gallery: 'amara_gallery',
  settings: 'amara_settings',
}

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* quota */ }
}

function removeDietaryTags(dishes) {
  return dishes.map((dish) => {
    const dietary = (dish.dietary || []).filter((tag) => tag !== 'Vegetarian' && tag !== 'Halal')
    return dietary.length === (dish.dietary || []).length ? dish : { ...dish, dietary }
  })
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [dishes, setDishes] = useState(() => removeDietaryTags(load(KEYS.dishes, seedDishes)))
  const [reservations, setReservations] = useState(() => load(KEYS.reservations, []))
  const [gallery, setGallery] = useState(() => load(KEYS.gallery, seedGallery))
  const [settings, setSettings] = useState(() => load(KEYS.settings, defaultSettings))
  const [loading] = useState(false)

  useEffect(() => { persist(KEYS.dishes, dishes) }, [dishes])
  useEffect(() => { persist(KEYS.reservations, reservations) }, [reservations])
  useEffect(() => { persist(KEYS.gallery, gallery) }, [gallery])
  useEffect(() => { persist(KEYS.settings, settings) }, [settings])

  // ---- Dishes ----
  const addDish = (dish) => setDishes((prev) => [{ ...dish, id: uid('dish') }, ...prev])
  const updateDish = (id, patch) =>
    setDishes((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)))
  const deleteDish = (id) => setDishes((prev) => prev.filter((d) => d.id !== id))
  const getDish = (id) => dishes.find((d) => d.id === id)

  // ---- Reservations ----
  const addReservation = (r) => {
    const rec = { ...r, id: uid('res'), status: 'pending', createdAt: new Date().toISOString() }
    setReservations((prev) => [rec, ...prev])
    return rec
  }
  const setReservationStatus = (id, status) =>
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))

  // ---- Gallery ----
  const addGalleryImage = (item) => setGallery((prev) => [{ ...item, id: uid('gal') }, ...prev])
  const deleteGalleryImage = (id) => setGallery((prev) => prev.filter((g) => g.id !== id))

  const value = useMemo(() => ({
    loading, dishes, gallery, reservations, settings,
    addDish, updateDish, deleteDish, getDish,
    addReservation, setReservationStatus,
    addGalleryImage, deleteGalleryImage,
    updateSettings: (patch) => setSettings((prev) => ({ ...prev, ...patch })),
    reviews: seedReviews,
  }), [loading, dishes, gallery, reservations, settings])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
