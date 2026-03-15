'use client'

import { ArrowRight, MapPin, Clock, Mail, Instagram, Twitter, Menu } from "lucide-react"
import Image from "next/image"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { useRef, useState, useEffect } from "react"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] },
  }),
}

const rotatingWords = ["Speaks", "Lives", "Defines", "Inspires", "Endures"]

function RotatingWord() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingWords.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <span className="inline-flex overflow-hidden relative align-baseline">
      <AnimatePresence mode="wait">
        <motion.span
          key={rotatingWords[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] }}
          className="inline-block"
        >
          {rotatingWords[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const exhibitions = [
  {
    title: "Threads of Origin",
    artist: "Obiora Udechukwu",
    date: "Mar 15 – Apr 30, 2026",
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80",
  },
  {
    title: "Ancestral Geometries",
    artist: "Peju Alatise",
    date: "May 1 – Jun 20, 2026",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80",
  },
  {
    title: "Between Earth & Spirit",
    artist: "El Anatsui",
    date: "Jul 5 – Aug 25, 2026",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&q=80",
  },
]

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80",
    alt: "Abstract painting with bold strokes",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80",
    alt: "Contemporary African sculpture",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
    alt: "Gallery interior with curated artworks",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=600&q=80",
    alt: "Art installed in architectural space",
    span: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80",
    alt: "Mixed media installation",
    span: "",
  },
]

function ParallaxHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative w-full h-screen overflow-hidden">
      {/* Video background with parallax */}
      <motion.div className="absolute inset-0 -top-[10%] h-[120%]" style={{ y }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Warm overlay */}
      <div className="absolute inset-0 bg-[#F3E8D8]/45 backdrop-blur-[1px]" />

      {/* Hero content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xs tracking-[0.5em] uppercase text-[#15353D]/70 mb-6"
          style={{ fontFamily: 'var(--font-suisse-neue)' }}
        >
          Cultural Art &amp; Space Design
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light leading-[0.95] tracking-tight text-[#15353D]"
          style={{ fontFamily: 'var(--font-canela)' }}
        >
          Where Art
          <br />
          <span className="italic text-[#337045]"><RotatingWord /></span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-8 text-[#15353D]/60 max-w-lg text-base leading-relaxed"
          style={{ fontFamily: 'var(--font-suisse-works)' }}
        >
          African art as narrative. Spaces designed with identity,
          presence, and cultural meaning.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          href="#exhibitions"
          className="mt-10 group flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-[#15353D] hover:text-[#337045] transition-colors"
          style={{ fontFamily: 'var(--font-suisse-neue)' }}
        >
          View Exhibitions
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#15353D]/40" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[#15353D]/40 to-transparent animate-pulse" />
      </motion.div>
    </section>
  )
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <main className="min-h-screen bg-[#F3E8D8] text-[#15353D]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#FFFFFF]/80 backdrop-blur-xl border-b border-[#15353D]/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo text */}
          <a href="#" className="flex flex-col leading-none" style={{ fontFamily: 'var(--font-suisse-neue)', fontWeight: 500 }}>
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#15353D]">Pet Art</span>
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#15353D]">Gallery</span>
          </a>

          <div className="hidden md:flex items-center gap-10 text-[13px] tracking-[0.15em] uppercase text-[#15353D]/50" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
            <a href="#exhibitions" className="hover:text-[#337045] transition-colors duration-300">
              Exhibitions
            </a>
            <a href="#collection" className="hover:text-[#337045] transition-colors duration-300">
              Collection
            </a>
            <a href="#about" className="hover:text-[#337045] transition-colors duration-300">
              About
            </a>
            <a href="#visit" className="hover:text-[#337045] transition-colors duration-300">
              Visit
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#visit"
              className="hidden md:block text-[13px] tracking-[0.12em] uppercase border border-[#15353D] px-5 py-2.5 text-[#15353D] hover:bg-[#15353D] hover:text-[#F3E8D8] transition-all duration-300"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Plan Visit
            </a>
            <button
              className="md:hidden p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5 text-[#15353D]" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t border-[#15353D]/10 px-6 py-6 space-y-4"
          >
            {["Exhibitions", "Collection", "About", "Visit"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm tracking-[0.15em] uppercase text-[#15353D]/60 hover:text-[#337045] transition-colors"
                style={{ fontFamily: 'var(--font-suisse-neue)' }}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Hero */}
      <ParallaxHero />

      {/* Exhibitions Section */}
      <section id="exhibitions" className="py-28 md:py-36 px-6 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16 md:mb-20"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-xs tracking-[0.4em] uppercase text-[#C7671B] mb-4"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Now Showing
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-4xl md:text-5xl font-light tracking-tight text-[#15353D]"
              style={{ fontFamily: 'var(--font-canela)' }}
            >
              Current Exhibitions
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 md:gap-5">
            {exhibitions.map((exhibit, i) => (
              <motion.div
                key={exhibit.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                custom={i}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F3E8D8]">
                  <Image
                    src={exhibit.image}
                    alt={exhibit.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="pt-5 pb-2">
                  <p className="text-[11px] tracking-[0.3em] uppercase text-[#C7671B]/70 mb-1.5" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
                    {exhibit.date}
                  </p>
                  <h3 className="text-xl font-light text-[#15353D] mb-0.5" style={{ fontFamily: 'var(--font-canela-text)' }}>{exhibit.title}</h3>
                  <p className="text-sm text-[#15353D]/50" style={{ fontFamily: 'var(--font-suisse-works)' }}>{exhibit.artist}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statement / About Section */}
      <section id="about" className="py-28 md:py-36 px-6 bg-[#15353D]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-xs tracking-[0.4em] uppercase text-[#C7671B] mb-10"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Our Philosophy
            </motion.p>
            <motion.blockquote
              variants={fadeUp}
              custom={1}
              className="text-2xl md:text-3xl lg:text-[2.5rem] font-light leading-[1.4] text-[#F3E8D8]"
              style={{ fontFamily: 'var(--font-canela)' }}
            >
              &ldquo;We do not sell art as decoration.
              We curate art as identity.&rdquo;
            </motion.blockquote>
            <motion.div
              variants={fadeUp}
              custom={2}
              className="mt-12 w-10 h-px bg-[#337045] mx-auto"
            />
            <motion.p
              variants={fadeUp}
              custom={3}
              className="mt-6 text-[#F3E8D8]/50 text-sm leading-relaxed max-w-lg mx-auto"
              style={{ fontFamily: 'var(--font-suisse-works)' }}
            >
              Every space curated by Pet Art Gallery feels intentional, elevated, and culturally meaningful.
            </motion.p>
            <motion.p
              variants={fadeUp}
              custom={4}
              className="mt-8 text-xs text-[#F3E8D8]/30 tracking-[0.2em] uppercase"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Founded by Dr. Ngozi Rosemary Akande
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Collection Grid */}
      <section id="collection" className="py-28 md:py-36 px-6 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16 md:mb-20 flex items-end justify-between"
          >
            <div>
              <motion.p
                variants={fadeUp}
                custom={0}
                className="text-xs tracking-[0.4em] uppercase text-[#C7671B] mb-4"
                style={{ fontFamily: 'var(--font-suisse-neue)' }}
              >
                Curated Collection
              </motion.p>
              <motion.h2
                variants={fadeUp}
                custom={1}
                className="text-4xl md:text-5xl font-light tracking-tight text-[#15353D]"
                style={{ fontFamily: 'var(--font-canela)' }}
              >
                Selected Works
              </motion.h2>
            </div>
            <motion.a
              variants={fadeUp}
              custom={2}
              href="#"
              className="hidden md:flex items-center gap-2 text-[13px] tracking-[0.12em] uppercase text-[#15353D]/50 hover:text-[#337045] transition-colors group"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              View All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                custom={i}
                className={`relative aspect-square overflow-hidden bg-[#F3E8D8] group cursor-pointer ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-20 md:py-28 px-6 bg-[#F3E8D8]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-12 md:gap-16"
          >
            {[
              { title: "Cultural Pride", desc: "We celebrate African heritage with confidence, depth, and relevance." },
              { title: "Authenticity", desc: "Every artwork and narrative is grounded in genuine cultural expression." },
              { title: "Storytelling", desc: "Art is presented as meaning and message, not ornament." },
            ].map((value, i) => (
              <motion.div key={value.title} variants={fadeUp} custom={i} className="text-center">
                <h3 className="text-2xl font-light text-[#15353D] mb-3" style={{ fontFamily: 'var(--font-canela)' }}>{value.title}</h3>
                <p className="text-[#15353D]/50 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-suisse-works)' }}>{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Visit Section */}
      <section id="visit" className="py-28 md:py-36 px-6 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-xs tracking-[0.4em] uppercase text-[#C7671B] mb-4"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Plan Your Visit
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-4xl md:text-5xl font-light tracking-tight mb-12 text-[#15353D]"
              style={{ fontFamily: 'var(--font-canela)' }}
            >
              Come See Us
            </motion.h2>

            <motion.div variants={fadeUp} custom={2} className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#337045] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-[#15353D]/40 mb-1 tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-suisse-neue)' }}>Location</p>
                  <p className="text-[#15353D]/70 leading-relaxed" style={{ fontFamily: 'var(--font-suisse-works)' }}>
                    42 Victoria Island Crescent
                    <br />
                    Lagos, Nigeria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#337045] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-[#15353D]/40 mb-1 tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-suisse-neue)' }}>Hours</p>
                  <p className="text-[#15353D]/70 leading-relaxed" style={{ fontFamily: 'var(--font-suisse-works)' }}>
                    Tuesday &ndash; Saturday: 10am &ndash; 7pm
                    <br />
                    Sunday: 12pm &ndash; 5pm
                    <br />
                    Monday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#337045] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] text-[#15353D]/40 mb-1 tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-suisse-neue)' }}>Contact</p>
                  <p className="text-[#15353D]/70" style={{ fontFamily: 'var(--font-suisse-works)' }}>hello@petartgallery.com</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col justify-center"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-xs tracking-[0.4em] uppercase text-[#C7671B] mb-4"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Stay Connected
            </motion.p>
            <motion.h3
              variants={fadeUp}
              custom={1}
              className="text-2xl font-light mb-4 text-[#15353D] leading-relaxed"
              style={{ fontFamily: 'var(--font-canela)' }}
            >
              Join our mailing list for exhibition previews and cultural events.
            </motion.h3>
            <motion.div variants={fadeUp} custom={2} className="mt-6 flex gap-0">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-[#F3E8D8]/30 border border-[#15353D]/20 px-5 py-3 text-sm text-[#15353D] placeholder:text-[#15353D]/30 focus:outline-none focus:border-[#337045] transition-colors"
                style={{ fontFamily: 'var(--font-suisse-neue)' }}
              />
              <button
                className="px-6 py-3 bg-[#337045] text-[#F3E8D8] text-[13px] tracking-[0.1em] uppercase hover:bg-[#15353D] transition-colors shrink-0"
                style={{ fontFamily: 'var(--font-suisse-neue)' }}
              >
                Subscribe
              </button>
            </motion.div>
            <motion.p
              variants={fadeUp}
              custom={3}
              className="mt-3 text-xs text-[#15353D]/30"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              No spam. Unsubscribe anytime.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#15353D]/10 bg-[#15353D]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col leading-none" style={{ fontFamily: 'var(--font-suisse-neue)', fontWeight: 500 }}>
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#F3E8D8]">Pet Art</span>
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#F3E8D8]">Gallery</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#F3E8D8]/40 hover:text-[#C7671B] transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-[#F3E8D8]/40 hover:text-[#C7671B] transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
          <p className="text-xs text-[#F3E8D8]/30 tracking-wider" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
            &copy; 2026 Pet Art Gallery. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
