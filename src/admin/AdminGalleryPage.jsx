import { useRef, useState } from 'react'
import { Upload, Trash2, Loader2, Images } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { fileToDataUrl } from '../utils/imageFile'
import EmptyState from '../components/EmptyState'
import Photo from '../components/Photo'

const CATEGORIES = ['Food', 'Coffee', 'Interior', 'Desserts', 'Moments']

export default function AdminGalleryPage() {
  const { gallery, addGalleryImage, deleteGalleryImage } = useStore()
  const [confirmId, setConfirmId] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef(null)

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    setUploading(true); setError('')
    try {
      for (const file of files) {
        if (!file.type.startsWith('image/')) { setError(`${file.name} is not an image`); continue }
        const dataUrl = await fileToDataUrl(file)
        const name = file.name.replace(/\.[^.]+$/, '')
        const guess = CATEGORIES.find((c) => name.toLowerCase().includes(c.toLowerCase())) || 'Moments'
        addGalleryImage({ title: name.replace(/[-_]/g, ' '), category: guess, image: dataUrl })
      }
    } catch {
      setError('Something went wrong while uploading. Please try again.')
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl">Gallery Management</h1>
          <p className="mt-1 text-sm text-cocoa/60">Upload, review and remove the photographs shown on your website.</p>
        </div>
        <label className="btn-primary cursor-pointer">
          {uploading ? <><Loader2 size={16} className="animate-spin" /> Uploading…</> : <><Upload size={16} /> Upload Images</>}
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleUpload} />
        </label>
      </div>

      {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}

      {gallery.length === 0 ? (
        <EmptyState icon={Images} title="Gallery is empty" subtitle="Upload your first photographs to populate the website gallery." />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {gallery.map((g) => (
            <figure key={g.id} className="group relative overflow-hidden rounded-2xl bg-white shadow-card">
              <Photo src={g.image} alt={g.title} className="aspect-square w-full object-cover" />
              <figcaption className="p-3">
                <p className="truncate text-sm font-medium">{g.title}</p>
                <p className="text-xs text-olive">{g.category}</p>
              </figcaption>
              {confirmId === g.id ? (
                <button onClick={() => { deleteGalleryImage(g.id); setConfirmId(null) }}
                  className="absolute inset-0 flex items-center justify-center bg-red-600/90 text-sm font-semibold text-white">
                  Delete permanently?
                </button>
              ) : (
                <button onClick={() => setConfirmId(g.id)} aria-label={`Delete ${g.title}`}
                  className="absolute right-2 top-2 rounded-full bg-cocoa/70 p-2 text-cream opacity-0 transition group-hover:opacity-100">
                  <Trash2 size={15} />
                </button>
              )}
            </figure>
          ))}
        </div>
      )}
    </div>
  )
}
