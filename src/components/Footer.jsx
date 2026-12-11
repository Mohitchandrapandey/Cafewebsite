import { Link } from 'react-router-dom'
import { Instagram, MapPin, MessageCircle, Phone, Mail, Clock } from 'lucide-react'
import Logo from './Logo'
import { useStore } from '../context/StoreContext'

export default function Footer() {
  const { settings } = useStore()
  return (
    <footer className="bg-cocoa text-cream/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo dark />
          <p className="max-w-xs text-sm leading-relaxed">
            A premium café &amp; restaurant experience in the heart of Dubai — artisan coffee,
            refined cuisine and an ambience designed for lingering.
          </p>
          <div className="flex gap-3 pt-2">
            <a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 transition hover:border-cream hover:text-cream">
              <Instagram size={18} />
            </a>
            <a href={settings.whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 transition hover:border-cream hover:text-cream">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-lg text-cream">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[['/', 'Home'], ['/menu', 'Menu'], ['/about', 'About'], ['/gallery', 'Gallery'], ['/reservation', 'Reservation'], ['/contact', 'Contact']].map(([to, label]) => (
              <li key={to}><Link className="transition hover:text-cream" to={to}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-lg text-cream">Opening Hours</h4>
          <ul className="space-y-2.5 text-sm">
            {settings.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span><span className="text-cream">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-lg text-cream">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-olive" />{settings.address}</li>
            <li className="flex gap-3"><Phone size={16} className="shrink-0 text-olive" />{settings.phone}</li>
            <li className="flex gap-3"><Mail size={16} className="shrink-0 text-olive" />{settings.email}</li>
            <li className="flex gap-3"><Clock size={16} className="mt-0.5 shrink-0 text-olive" />{settings.hours[0].time} daily</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} {settings.cafeName}. All rights reserved. Crafted in Dubai.
      </div>
    </footer>
  )
}
