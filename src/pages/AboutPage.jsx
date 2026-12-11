import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HeartHandshake, Leaf, Star, Users, ArrowRight } from 'lucide-react'
import { ABOUT_IMAGES } from '../data/sampleData'
import SectionHeading from '../components/SectionHeading'
import Photo from '../components/Photo'

const fadeUp = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

const values = [
  { icon: HeartHandshake, title: 'Hospitality First', text: 'Every guest is welcomed like a regular and remembered like a friend.' },
  { icon: Leaf, title: 'Honest Ingredients', text: 'We name every supplier, source seasonally and cook from scratch — always.' },
  { icon: Star, title: 'Quiet Luxury', text: 'Refinement without pretension: thoughtful details, unhurried service.' },
  { icon: Users, title: 'Community', text: 'We host neighbourhood supper clubs, barista masterclasses and charity mornings.' },
]

const team = [
  { name: 'Omar Al Rashid', role: 'Founder', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&h=600&q=80' },
  { name: 'Elena Moreau', role: 'Head Chef', img: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=500&h=600&q=80' },
  { name: 'Yusuf Karim', role: 'Head Barista', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&h=600&q=80' },
]

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      {/* Hero */}
      <div className="container-x mb-20 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-olive">Since 2018</p>
        <h1 className="mx-auto max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
          A Café Built on Stories, Spice &amp; Slow Mornings
        </h1>
      </div>

      {/* Story */}
      <div className="container-x mb-24 grid items-center gap-14 lg:grid-cols-2">
        <motion.div {...fadeUp} className="relative">
          <Photo src={ABOUT_IMAGES[0]} alt="Our interior" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card" />
          <Photo src={ABOUT_IMAGES[1]} alt="Detail corner"
            className="absolute -bottom-10 -right-4 hidden w-1/2 rounded-2xl border-4 border-cream object-cover shadow-hover sm:block lg:-right-10" />
        </motion.div>
        <motion.div {...fadeUp}>
          <SectionHeading align="left" eyebrow="Our Story" title="From a Dream to Downtown's Favourite Table" />
          <p className="mb-4 leading-relaxed text-cocoa/75">
            In 2018, Omar returned to Dubai after a decade in Paris and Melbourne, carrying a
            single suitcase and a stronger conviction: that this city deserved a café where
            coffee is respected, food is honest and nobody is rushed.
          </p>
          <p className="mb-4 leading-relaxed text-cocoa/75">
            What began as a 40-seat espresso bar has grown into a full restaurant — yet the
            soul remains the same. Bread is still baked at 5 AM, the same playlists still
            hum at golden hour, and the team still remembers how you take your coffee.
          </p>
          <p className="leading-relaxed text-cocoa/75">
            Our philosophy is simple: <em className="font-serif">serve fewer things, better</em> —
            and make every guest feel they've discovered a secret.
          </p>
        </motion.div>
      </div>

      {/* Values */}
      <section className="bg-white py-24">
        <div className="container-x">
          <SectionHeading eyebrow="What We Stand For" title="Our Values" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div key={v.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-3xl bg-cream p-8 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-olive text-cream">
                  <v.icon size={24} />
                </div>
                <h3 className="mb-2 font-serif text-xl">{v.title}</h3>
                <p className="text-sm leading-relaxed text-cocoa/70">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Food quality band */}
      <section className="container-x py-24">
        <div className="grid items-center gap-12 rounded-[2.5rem] bg-cocoa px-8 py-14 text-cream sm:px-14 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" light eyebrow="Food Quality" title="Obsession, Measured in Millimetres" />
            <ul className="space-y-3 text-sm leading-relaxed text-cream/80">
              <li>— Eggs poached to 63.5°C, every single time</li>
              <li>— Beans roasted weekly at our Dubai roastery</li>
              <li>— Zero freezers: nothing served is ever frozen</li>
              <li>— HACCP-certified kitchens, audited monthly</li>
            </ul>
          </div>
          <Photo src={ABOUT_IMAGES[1]} alt="Chef preparing food" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>

      {/* Team */}
      <div className="container-x">
        <SectionHeading eyebrow="The People" title="Meet the Team" />
        <div className="grid gap-8 sm:grid-cols-3">
          {team.map((t, i) => (
            <motion.div key={t.name} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }} className="card text-center">
              <Photo src={t.img} alt={t.name} className="aspect-[4/5] w-full object-cover" />
              <div className="p-6">
                <h3 className="font-serif text-xl">{t.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-widest text-olive">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/reservation" className="btn-primary">Come Experience It <ArrowRight size={16} /></Link>
        </div>
      </div>
    </div>
  )
}
