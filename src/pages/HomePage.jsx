import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Sparkles, Coffee, ChefHat, Leaf } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { HERO_IMAGE, INTERIOR_IMAGE, EXPERIENCE_IMAGES } from '../data/sampleData'
import FoodCard from '../components/FoodCard'
import SectionHeading from '../components/SectionHeading'
import Photo from '../components/Photo'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function HomePage() {
  const { dishes, reviews } = useStore()
  const featured = dishes.filter((d) => d.popular && d.available).slice(0, 6)

  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-[100svh] items-center">
        <Photo src={HERO_IMAGE} alt="Café Amara ambience" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-cocoa/70 via-cocoa/45 to-cocoa/75" />
        <div className="container-x relative z-10 pt-24 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-beige">
            Downtown Dubai · Est. 2018
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-cream sm:text-5xl lg:text-6xl">
            Where Every Sip &amp; Bite<br className="hidden sm:block" /> Becomes a Ritual
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
            A sanctuary of artisan coffee and refined cuisine, crafted with the finest
            ingredients and served in an atmosphere of quiet luxury.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/menu" className="btn-light">Explore Menu <ArrowRight size={16} /></Link>
            <Link to="/reservation" className="btn border border-cream/40 text-cream hover:bg-cream hover:text-cocoa">
              Reserve a Table
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
            className="h-10 w-6 rounded-full border-2 border-cream/50 p-1.5">
            <div className="h-2 w-full rounded-full bg-cream/60" />
          </motion.div>
        </div>
      </section>

      {/* ---------- FEATURED DISHES ---------- */}
      <section className="container-x py-24">
        <SectionHeading eyebrow="Taste the Best" title="Featured Dishes"
          subtitle="Signature creations our guests return for — plated with precision and served with warmth." />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((dish, i) => <FoodCard key={dish.id} dish={dish} index={i} />)}
        </div>
        <div className="mt-12 text-center">
          <Link to="/menu" className="btn-primary">View Full Menu <ArrowRight size={16} /></Link>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section className="bg-white py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <motion.div {...fadeUp} className="relative">
            <Photo src={INTERIOR_IMAGE} alt="Café Amara interior" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card" />
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-cocoa px-8 py-6 text-cream shadow-hover sm:block lg:-right-8">
              <p className="font-serif text-4xl">7+</p>
              <p className="text-xs uppercase tracking-widest text-cream/70">Years of Craft</p>
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <SectionHeading align="left" eyebrow="Our Story" title="A Love Letter to Dubai's Café Culture" />
            <p className="mb-4 leading-relaxed text-cocoa/75">
              Café Amara was born from a simple belief — that a café can be the heartbeat of a
              neighbourhood. Tucked into Downtown Dubai, we blend Levantine warmth with
              European café elegance, roasting our own beans and baking from scratch daily.
            </p>
            <p className="mb-8 leading-relaxed text-cocoa/75">
              Every dish, from our truffle shakshuka to the pistachio mille-feuille, is a
              conversation between tradition and modern craft.
            </p>
            <Link to="/about" className="btn-outline">Discover Our Story</Link>
          </motion.div>
        </div>
      </section>

      {/* ---------- SPECIAL EXPERIENCE ---------- */}
      <section className="container-x py-24">
        <SectionHeading eyebrow="The Amara Experience" title="Crafted in Every Detail"
          subtitle="Ambience, ingredients and obsession with quality — the three pillars behind every visit." />
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { img: EXPERIENCE_IMAGES[0], icon: Coffee, title: 'Ambience', text: 'Soft lighting, natural textures and a curated soundtrack — designed for long conversations and slow mornings.' },
            { img: EXPERIENCE_IMAGES[1], icon: Leaf, title: 'Ingredients', text: 'Local farm produce, air-flown seafood and single-origin beans roasted weekly in Dubai.' },
            { img: EXPERIENCE_IMAGES[2], icon: ChefHat, title: 'Food Quality', text: 'A brigade of classically trained chefs, baking bread at dawn and finishing every plate to order.' },
          ].map((f, i) => (
            <motion.div key={f.title} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.1 }} className="card group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Photo src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute -bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-full bg-olive text-cream shadow-card">
                  <f.icon size={22} />
                </div>
              </div>
              <div className="p-7 pt-9">
                <h3 className="mb-2 font-serif text-xl">{f.title}</h3>
                <p className="text-sm leading-relaxed text-cocoa/70">{f.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- GALLERY STRIP ---------- */}
      <section className="bg-cocoa py-24">
        <div className="container-x">
          <SectionHeading light eyebrow="Moments" title="A Glimpse of Amara" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {EXPERIENCE_IMAGES.concat(EXPERIENCE_IMAGES.slice(0, 1)).map((src, i) => (
              <motion.div key={i} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.08 }}
                className="overflow-hidden rounded-2xl">
                <Photo src={src} alt="Gallery" loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-110" />
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/gallery" className="btn-light">View Full Gallery <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section className="container-x py-24">
        <SectionHeading eyebrow="Guest Love" title="What Our Guests Say" />
        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div key={r.id} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }} className="card p-8">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} size={16} className="fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="mb-6 text-sm italic leading-relaxed text-cocoa/75">“{r.text}”</p>
              <p className="font-serif text-lg">{r.name}</p>
              <p className="text-xs uppercase tracking-widest text-olive">Verified Guest</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- RESERVATION CTA ---------- */}
      <section className="container-x pb-24">
        <motion.div {...fadeUp}
          className="relative overflow-hidden rounded-[2.5rem] bg-cocoa px-8 py-16 text-center sm:px-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-olive/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-beige/10 blur-3xl" />
          <Sparkles className="mx-auto mb-5 text-olive" size={32} />
          <h2 className="mx-auto max-w-2xl font-serif text-3xl text-cream sm:text-4xl">
            Reserve Your Moment at Amara
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/70">
            Whether it's a sunrise flat white or a candle-lit dinner — your table is waiting.
            Booking takes less than a minute.
          </p>
          <Link to="/reservation" className="btn-light mt-8">Reserve a Table <ArrowRight size={16} /></Link>
        </motion.div>
      </section>
    </div>
  )
}
