import { useEffect, useState } from 'react'
import { X, Upload, Loader2, Trash2 } from 'lucide-react'
import { CATEGORIES, DIETARY_TYPES } from '../data/sampleData'
import { fileToDataUrl } from '../utils/imageFile'
import { useStore } from '../context/StoreContext'
import Photo from '../components/Photo'

const empty = {
  name: '', category: 'Breakfast', price: '', description: '', longDescription: '',
  ingredients: '', allergens: '', dietary: [], image: '', available: true, popular: false,
}

export default function DishFormModal({ dish, onClose }) {
  const { addDish, updateDish } = useStore()
  const editing = Boolean(dish)
  const [values, setValues] = useState(editing ? { ...empty, ...dish,
    ingredients: (dish.ingredients || []).join(', '), allergens: (dish.allergens || []).join(', ') } : empty)
  const [errors, setErrors] = useState({})
  const [imageError, setImageError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))
  const toggleDiet = (d) => setValues((v) => ({
    ...v, dietary: v.dietary.includes(d) ? v.dietary.filter((x) => x !== d) : [...v.dietary, d],
  }))

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setImageError('Choose an image file.')
      return
    }
    if (file.size > 12 * 1024 * 1024) {
      setImageError('Choose an image smaller than 12 MB.')
      return
    }
    setUploading(true)
    setImageError('')
    try {
      const dataUrl = await fileToDataUrl(file)
      setValues((v) => ({ ...v, image: dataUrl }))
    } catch {
      setImageError('Could not read this photo. Please try another image.')
    } finally {
      setUploading(false)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!values.name.trim()) errs.name = 'Dish name is required'
    if (!values.price || Number(values.price) <= 0) errs.price = 'Enter a valid price'
    if (!values.description.trim()) errs.description = 'Short description is required'
    setErrors(errs)
    if (Object.keys(errs).length) return

    const payload = {
      ...values,
      price: Number(values.price),
      ingredients: values.ingredients.split(',').map((s) => s.trim()).filter(Boolean),
      allergens: values.allergens.split(',').map((s) => s.trim()).filter(Boolean),
    }
    setSaving(true)
    setTimeout(() => {
      editing ? updateDish(dish.id, payload) : addDish(payload)
      onClose()
    }, 500)
  }

  const err = (k) => errors[k] ? 'input border-red-400' : 'input'

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-cocoa/60 p-0 sm:items-center sm:p-6" onClick={onClose}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-cream p-8 sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-2xl">{editing ? 'Edit Dish' : 'Add New Dish'}</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-cocoa/10" aria-label="Close"><X size={20} /></button>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <span className="label">Food Photograph</span>
            <div className="flex items-center gap-4">
              <div className="h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-beige">
                <Photo src={values.image} alt={values.name ? `${values.name} preview` : 'Dish photo preview'} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="btn-outline cursor-pointer px-5 py-2 text-xs">
                  {uploading ? <><Loader2 size={14} className="animate-spin" /> Uploading…</> : <><Upload size={14} /> {values.image ? 'Replace Photo' : 'Upload Photo'}</>}
                  <input type="file" accept="image/*" className="hidden" onChange={onFile} disabled={uploading} />
                </label>
                {values.image && (
                  <button type="button" className="btn-outline px-4 py-2 text-xs" onClick={() => setValues((v) => ({ ...v, image: '' }))}>
                    <Trash2 size={14} /> Remove Photo
                  </button>
                )}
              </div>
            </div>
            <p className="mt-2 text-xs text-cocoa/50">Optional · images are optimized before saving (max 12 MB upload).</p>
            {imageError && <p className="error-text">{imageError}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="dName">Dish Name *</label>
              <input id="dName" className={err('name')} value={values.name} onChange={set('name')} placeholder="Truffle Shakshuka" />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>
            <div>
              <label className="label" htmlFor="dPrice">Price (AED) *</label>
              <input id="dPrice" type="number" min="0" step="1" className={err('price')} value={values.price} onChange={set('price')} placeholder="68" />
              {errors.price && <p className="error-text">{errors.price}</p>}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="dCat">Category</label>
              <select id="dCat" className="input" value={values.category} onChange={set('category')}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <span className="label">Availability</span>
              <button type="button" onClick={() => setValues((v) => ({ ...v, available: !v.available }))}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${values.available ? 'border-olive bg-olive/10 text-cocoa' : 'border-cocoa/15 bg-white text-cocoa/60'}`}>
                {values.available ? 'Available on menu' : 'Hidden from menu'}
                <span className={`relative h-5 w-10 rounded-full transition ${values.available ? 'bg-olive' : 'bg-cocoa/20'}`}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${values.available ? 'left-5' : 'left-0.5'}`} />
                </span>
              </button>
            </div>
          </div>

          <div>
            <label className="label" htmlFor="dDesc">Short Description *</label>
            <input id="dDesc" className={err('description')} value={values.description} onChange={set('description')} placeholder="One appetising line for cards" />
            {errors.description && <p className="error-text">{errors.description}</p>}
          </div>
          <div>
            <label className="label" htmlFor="dLong">Detailed Description</label>
            <textarea id="dLong" rows={3} className="input resize-none" value={values.longDescription} onChange={set('longDescription')} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="dIng">Ingredients (comma separated)</label>
              <input id="dIng" className="input" value={values.ingredients} onChange={set('ingredients')} placeholder="Eggs, Truffle, Feta" />
            </div>
            <div>
              <label className="label" htmlFor="dAll">Allergens (comma separated)</label>
              <input id="dAll" className="input" value={values.allergens} onChange={set('allergens')} placeholder="Eggs, Dairy, Gluten" />
            </div>
          </div>
          <div>
            <span className="label">Dietary Type</span>
            <div className="flex flex-wrap gap-2">
              {DIETARY_TYPES.map((d) => (
                <button key={d} type="button" onClick={() => toggleDiet(d)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${values.dietary.includes(d) ? 'bg-cocoa text-cream' : 'bg-white text-cocoa/60 hover:bg-beige'}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-3 text-sm text-cocoa/80">
            <input type="checkbox" checked={values.popular} onChange={(e) => setValues((v) => ({ ...v, popular: e.target.checked }))}
              className="h-4 w-4 accent-[#777B5B]" />
            Mark as popular (appears in Featured Dishes on homepage)
          </label>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-60">
              {saving ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" /> Saving…</> : editing ? 'Save Changes' : 'Add Dish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
