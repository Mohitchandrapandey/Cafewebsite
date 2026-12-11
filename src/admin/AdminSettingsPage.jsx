import { useState } from 'react'
import { Save, CheckCircle2 } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useStore()
  const [values, setValues] = useState({ ...settings, hoursText: settings.hours.map((h) => `${h.days}|${h.time}`).join('\n') })
  const [saved, setSaved] = useState(false)

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const hours = values.hoursText.split('\n').map((line) => {
      const [days, time] = line.split('|').map((s) => s.trim())
      return days && time ? { days, time } : null
    }).filter(Boolean)
    updateSettings({ ...values, hours: hours.length ? hours : settings.hours })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl">Website Settings</h1>
        <p className="mt-1 text-sm text-cocoa/60">Update your café's public information — changes apply instantly across the site.</p>
      </div>

      <form onSubmit={submit} className="card space-y-5 p-8">
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="sName">Café Name</label>
            <input id="sName" className="input" value={values.cafeName} onChange={set('cafeName')} />
          </div>
          <div>
            <label className="label" htmlFor="sLogo">Logo Initials</label>
            <input id="sLogo" maxLength={3} className="input" value={values.logoText} onChange={set('logoText')} />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="sAddr">Address</label>
          <input id="sAddr" className="input" value={values.address} onChange={set('address')} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="sPhone">Phone</label>
            <input id="sPhone" className="input" value={values.phone} onChange={set('phone')} />
          </div>
          <div>
            <label className="label" htmlFor="sWa">WhatsApp Number</label>
            <input id="sWa" className="input" value={values.whatsapp} onChange={set('whatsapp')} />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="sEmail">Email</label>
          <input id="sEmail" type="email" className="input" value={values.email} onChange={set('email')} />
        </div>
        <div>
          <label className="label" htmlFor="sHours">Opening Hours (one per line, format: Days|Time)</label>
          <textarea id="sHours" rows={4} className="input resize-none" value={values.hoursText} onChange={set('hoursText')} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="sIg">Instagram URL</label>
            <input id="sIg" className="input" value={values.instagram} onChange={set('instagram')} />
          </div>
          <div>
            <label className="label" htmlFor="sWaL">WhatsApp Link (wa.me)</label>
            <input id="sWaL" className="input" value={values.whatsappLink} onChange={set('whatsappLink')} />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button type="submit" className="btn-primary"><Save size={16} /> Save Settings</button>
          {saved && (
            <span className="flex items-center gap-2 text-sm font-medium text-olive">
              <CheckCircle2 size={16} /> Saved — live on the website
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
