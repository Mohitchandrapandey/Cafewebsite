import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, MessageCircle, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { useStore } from '../context/StoreContext'

const initial = { name: '', email: '', message: '' }

export default function ContactPage() {
  const { settings } = useStore()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const errs = {
      name: values.name.trim() ? '' : 'Please enter your name',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? '' : 'Please enter a valid email',
      message: values.message.trim().length >= 10 ? '' : 'Message should be at least 10 characters',
    }
    setErrors(Object.fromEntries(Object.entries(errs).filter(([, v]) => v)))
    if (Object.values(errs).some(Boolean)) { setStatus('error'); return }
    setStatus('submitting')
    // Future phase: POST /api/contact
    setTimeout(() => { setStatus('success'); setValues(initial) }, 800)
  }

  return (
    <div className="pt-28 pb-24">
      <div className="container-x">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-olive">Get in Touch</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Contact Us</h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Info */}
          <div className="space-y-6 lg:col-span-2">
            <div className="card p-8">
              <ul className="space-y-5 text-sm">
                <li className="flex gap-4"><MapPin className="mt-0.5 shrink-0 text-olive" size={20} />
                  <div><p className="font-semibold">Address</p><p className="mt-1 text-cocoa/70">{settings.address}</p></div></li>
                <li className="flex gap-4"><Phone className="shrink-0 text-olive" size={20} />
                  <div><p className="font-semibold">Phone</p><a className="mt-1 block text-cocoa/70 hover:text-olive" href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a></div></li>
                <li className="flex gap-4"><Mail className="shrink-0 text-olive" size={20} />
                  <div><p className="font-semibold">Email</p><a className="mt-1 block text-cocoa/70 hover:text-olive" href={`mailto:${settings.email}`}>{settings.email}</a></div></li>
                <li className="flex gap-4"><Clock className="mt-0.5 shrink-0 text-olive" size={20} />
                  <div><p className="font-semibold">Opening Hours</p>
                    <ul className="mt-1 space-y-1 text-cocoa/70">
                      {settings.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}
                    </ul></div></li>
              </ul>
              <a href={settings.whatsappLink} target="_blank" rel="noreferrer" className="btn-primary mt-8 w-full">
                <MessageCircle size={17} /> Chat on WhatsApp
              </a>
            </div>

            {/* Maps placeholder */}
            <div className="card relative flex min-h-[240px] items-center justify-center overflow-hidden bg-beige p-8 text-center">
              <div>
                <MapPin size={36} className="mx-auto mb-3 text-cocoa/40" />
                <p className="font-serif text-xl">Find us in Downtown Dubai</p>
                <p className="mt-2 text-sm text-cocoa/60">{settings.address}</p>
                <a href="https://maps.google.com/?q=Downtown+Dubai" target="_blank" rel="noreferrer"
                  className="btn-outline mt-5 px-5 py-2 text-xs">Open in Google Maps</a>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="lg:col-span-3">
            <div className="card p-8 sm:p-10">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <CheckCircle2 size={56} className="mb-4 text-olive" strokeWidth={1.5} />
                  <h2 className="font-serif text-2xl">Message Sent</h2>
                  <p className="mt-2 max-w-sm text-sm text-cocoa/70">We usually reply within one business day.</p>
                  <button className="btn-outline mt-6" onClick={() => setStatus('idle')}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-5">
                  {status === 'error' && (
                    <div className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                      <AlertCircle size={18} className="mt-0.5 shrink-0" /> Please review the highlighted fields.
                    </div>
                  )}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="cName">Your Name *</label>
                      <input id="cName" className={`input ${errors.name ? 'border-red-400' : ''}`} value={values.name} onChange={set('name')} placeholder="Full name" />
                      {errors.name && <p className="error-text">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="label" htmlFor="cEmail">Email *</label>
                      <input id="cEmail" type="email" className={`input ${errors.email ? 'border-red-400' : ''}`} value={values.email} onChange={set('email')} placeholder="you@example.com" />
                      {errors.email && <p className="error-text">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="label" htmlFor="cMsg">Message *</label>
                    <textarea id="cMsg" rows={6} className={`input resize-none ${errors.message ? 'border-red-400' : ''}`}
                      value={values.message} onChange={set('message')} placeholder="How can we help?" />
                    {errors.message && <p className="error-text">{errors.message}</p>}
                  </div>
                  <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full disabled:opacity-60">
                    {status === 'submitting' ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" /> Sending…</> : <><Send size={16} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
