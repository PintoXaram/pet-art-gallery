'use client'

import { ArrowRight, ArrowUpRight, MapPin, Clock, Mail, Instagram, Twitter, Menu, X } from "lucide-react"
import Image from "next/image"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { useRef, useState, useEffect } from "react"

/* ─── Animation Variants ─── */

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
}

const lineReveal = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
}

const rotatingWords = ["Speaks", "Lives", "Defines", "Inspires", "Endures"]

function RotatingWord() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingWords.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <span className="inline-flex overflow-hidden relative align-baseline">
      <AnimatePresence mode="wait">
        <motion.span
          key={rotatingWords[index]}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="inline-block"
        >
          {rotatingWords[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* ─── Data ─── */

const exhibitions = [
  {
    title: "Threads of Origin",
    artist: "Obiora Udechukwu",
    date: "Mar 15 – Apr 30, 2026",
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80",
    medium: "Mixed Media on Canvas",
  },
  {
    title: "Ancestral Geometries",
    artist: "Peju Alatise",
    date: "May 1 – Jun 20, 2026",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80",
    medium: "Sculpture & Installation",
  },
  {
    title: "Between Earth & Spirit",
    artist: "El Anatsui",
    date: "Jul 5 – Aug 25, 2026",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&q=80",
    medium: "Recycled Metal Assemblage",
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

/* ─── Hero ─── */

function EditorialHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative w-full min-h-screen overflow-hidden bg-[#FAFAF7]">
      {/* Large background number */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-[10%] select-none pointer-events-none">
        <span className="text-[28vw] font-thin text-[#1A1A1A]/[0.03] leading-none" style={{ fontFamily: 'var(--font-canela)' }}>
          26
        </span>
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-screen flex flex-col justify-end px-6 md:px-16 pb-20 md:pb-28"
      >
        {/* Top editorial label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute top-32 left-6 md:left-16"
        >
          <p
            className="text-[11px] tracking-[0.5em] uppercase text-[#9B8E7E]"
            style={{ fontFamily: 'var(--font-suisse-neue)' }}
          >
            Est. Lagos, Nigeria
          </p>
        </motion.div>

        {/* Main headline — editorial oversized */}
        <div className="max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(3rem,10vw,9rem)] font-thin leading-[0.9] tracking-[-0.03em] text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-canela)' }}
          >
            Where Art
            <br />
            <span className="italic text-[#C7671B]"><RotatingWord /></span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="h-px bg-[#1A1A1A]/15 mt-10 mb-8 max-w-xl"
          />

          <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-20">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="text-[#1A1A1A]/50 max-w-md text-base leading-[1.7]"
              style={{ fontFamily: 'var(--font-suisse-works)' }}
            >
              African art as narrative. Spaces designed with identity,
              presence, and cultural meaning.
            </motion.p>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              href="#exhibitions"
              className="group flex items-center gap-3 text-[13px] tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#B8965A] transition-colors duration-500"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Explore
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
            </motion.a>
          </div>
        </div>

        {/* Scroll indicator — right side */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-28 right-6 md:right-16 flex flex-col items-center gap-3 z-10"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#9B8E7E] [writing-mode:vertical-lr]" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[#9B8E7E] to-transparent animate-pulse" />
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── Main Page ─── */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <main className="min-h-screen bg-[#FAFAF7] text-[#1A1A1A]">
      {/* ── Navigation ── */}
      <nav className="fixed top-0 w-full z-50 bg-[#FAFAF7]/90 backdrop-blur-2xl">
        <div className="mx-auto px-6 md:px-16 py-6 flex items-center justify-between">
          <a href="#" className="flex items-baseline gap-1" style={{ fontFamily: 'var(--font-suisse-neue)', fontWeight: 400 }}>
            <span className="text-[13px] tracking-[0.25em] uppercase text-[#1A1A1A]">Pet Art Gallery</span>
          </a>

          <div className="hidden md:flex items-center gap-12 text-[12px] tracking-[0.2em] uppercase text-[#9B8E7E]" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
            <a href="#exhibitions" className="hover:text-[#1A1A1A] transition-colors duration-500">Exhibitions</a>
            <a href="#collection" className="hover:text-[#1A1A1A] transition-colors duration-500">Collection</a>
            <a href="#about" className="hover:text-[#1A1A1A] transition-colors duration-500">About</a>
            <a href="#visit" className="hover:text-[#1A1A1A] transition-colors duration-500">Visit</a>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="#visit"
              className="hidden md:block text-[12px] tracking-[0.15em] uppercase text-[#1A1A1A] border-b border-[#1A1A1A] pb-0.5 hover:text-[#B8965A] hover:border-[#B8965A] transition-all duration-500"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Plan Visit
            </a>
            <button
              className="md:hidden p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-[#1A1A1A]/5"
            >
              <div className="px-6 py-8 space-y-6 bg-[#FAFAF7]">
                {["Exhibitions", "Collection", "About", "Visit"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-2xl font-light text-[#1A1A1A]"
                    style={{ fontFamily: 'var(--font-canela)' }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Hero ── */}
      <EditorialHero />

      {/* ── Exhibitions — Editorial List ── */}
      <section id="exhibitions" className="px-6 md:px-16 py-32 md:py-44 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-baseline justify-between mb-20"
          >
            <div>
              <motion.p
                variants={reveal}
                custom={0}
                className="text-[11px] tracking-[0.5em] uppercase text-[#C7671B] mb-5"
                style={{ fontFamily: 'var(--font-suisse-neue)' }}
              >
                Now Showing
              </motion.p>
              <motion.h2
                variants={reveal}
                custom={1}
                className="text-5xl md:text-7xl font-thin tracking-[-0.02em] text-[#1A1A1A]"
                style={{ fontFamily: 'var(--font-canela)' }}
              >
                Exhibitions
              </motion.h2>
            </div>
            <motion.span
              variants={reveal}
              custom={2}
              className="hidden md:block text-8xl font-thin text-[#1A1A1A]/[0.06]"
              style={{ fontFamily: 'var(--font-canela)' }}
            >
              03
            </motion.span>
          </motion.div>

          {/* Editorial exhibition rows */}
          <div className="space-y-0">
            {exhibitions.map((exhibit, i) => (
              <motion.div
                key={exhibit.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
              >
                <motion.div variants={lineReveal} className="h-px bg-[#1A1A1A]/10" />
                <div className="group cursor-pointer grid md:grid-cols-12 gap-6 md:gap-8 py-10 md:py-14 items-center">
                  {/* Number */}
                  <motion.span
                    variants={reveal}
                    custom={0}
                    className="hidden md:block md:col-span-1 text-5xl font-thin text-[#B8965A]/20"
                    style={{ fontFamily: 'var(--font-canela)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </motion.span>

                  {/* Image */}
                  <motion.div
                    variants={reveal}
                    custom={1}
                    className="md:col-span-3 relative aspect-[4/5] overflow-hidden bg-[#F0EEEB]"
                  >
                    <Image
                      src={exhibit.image}
                      alt={exhibit.title}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                    />
                  </motion.div>

                  {/* Info */}
                  <motion.div
                    variants={reveal}
                    custom={2}
                    className="md:col-span-5 space-y-3"
                  >
                    <h3
                      className="text-3xl md:text-4xl font-light text-[#1A1A1A] group-hover:text-[#B8965A] transition-colors duration-500"
                      style={{ fontFamily: 'var(--font-canela)' }}
                    >
                      {exhibit.title}
                    </h3>
                    <p className="text-sm text-[#9B8E7E]" style={{ fontFamily: 'var(--font-suisse-works)' }}>
                      {exhibit.artist}
                    </p>
                    <p className="text-xs text-[#1A1A1A]/30" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
                      {exhibit.medium}
                    </p>
                  </motion.div>

                  {/* Date + Arrow */}
                  <motion.div
                    variants={reveal}
                    custom={3}
                    className="md:col-span-3 flex items-center justify-between md:flex-col md:items-end md:justify-center gap-4"
                  >
                    <p className="text-[11px] tracking-[0.3em] uppercase text-[#9B8E7E]" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
                      {exhibit.date}
                    </p>
                    <ArrowUpRight className="w-5 h-5 text-[#1A1A1A]/20 group-hover:text-[#B8965A] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={lineReveal}
              className="h-px bg-[#1A1A1A]/10"
            />
          </div>
        </div>
      </section>

      {/* ── Philosophy — Full-bleed dark ── */}
      <section id="about" className="relative py-36 md:py-48 px-6 md:px-16 bg-[#15353D] overflow-hidden">
        {/* Decorative green line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-[#337045]/50 to-transparent" />

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-16"
          >
            <motion.p
              variants={reveal}
              custom={0}
              className="text-[11px] tracking-[0.5em] uppercase text-[#C7671B] text-center"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Philosophy
            </motion.p>

            <motion.blockquote
              variants={reveal}
              custom={1}
              className="text-3xl md:text-5xl lg:text-[3.5rem] font-thin leading-[1.2] text-[#FAFAF7] text-center tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-canela)' }}
            >
              &ldquo;We do not sell art<br className="hidden md:block" /> as decoration.
              We curate<br className="hidden md:block" /> art as <span className="italic text-[#C7671B]">identity</span>.&rdquo;
            </motion.blockquote>

            <motion.div variants={reveal} custom={2} className="flex flex-col items-center gap-6">
              <div className="w-12 h-px bg-[#337045]/40" />
              <p className="text-sm text-[#FAFAF7]/40 text-center leading-[1.8] max-w-lg" style={{ fontFamily: 'var(--font-suisse-works)' }}>
                Every space curated by Pet Art Gallery feels intentional,
                elevated, and culturally meaningful.
              </p>
              <p className="text-[11px] text-[#FAFAF7]/20 tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
                Founded by Dr. Ngozi Rosemary Akande
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Collection — Masonry Grid ── */}
      <section id="collection" className="px-6 md:px-16 py-32 md:py-44 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mb-20 flex items-end justify-between"
          >
            <div>
              <motion.p
                variants={reveal}
                custom={0}
                className="text-[11px] tracking-[0.5em] uppercase text-[#B8965A] mb-5"
                style={{ fontFamily: 'var(--font-suisse-neue)' }}
              >
                Curated Collection
              </motion.p>
              <motion.h2
                variants={reveal}
                custom={1}
                className="text-5xl md:text-7xl font-thin tracking-[-0.02em] text-[#1A1A1A]"
                style={{ fontFamily: 'var(--font-canela)' }}
              >
                Selected Works
              </motion.h2>
            </div>
            <motion.a
              variants={reveal}
              custom={2}
              href="#"
              className="hidden md:flex items-center gap-2 text-[12px] tracking-[0.15em] uppercase text-[#9B8E7E] hover:text-[#1A1A1A] transition-colors duration-500 group"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              View All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-500" />
            </motion.a>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={reveal}
                custom={i * 0.5}
                className={`relative aspect-square overflow-hidden bg-[#F0EEEB] group cursor-pointer ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/10 transition-colors duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand Values — Horizontal editorial ── */}
      <section className="px-6 md:px-16 py-24 md:py-32 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={lineReveal} className="h-px bg-[#1A1A1A]/10 mb-16" />
            <div className="grid md:grid-cols-3 gap-0">
              {[
                { title: "Cultural Pride", desc: "We celebrate African heritage with confidence, depth, and relevance." },
                { title: "Authenticity", desc: "Every artwork and narrative is grounded in genuine cultural expression." },
                { title: "Storytelling", desc: "Art is presented as meaning and message, not ornament." },
              ].map((value, i) => (
                <motion.div
                  key={value.title}
                  variants={reveal}
                  custom={i}
                  className="py-8 md:py-0 md:px-10 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r last:border-0 border-[#1A1A1A]/10"
                >
                  <span className="text-[11px] tracking-[0.5em] uppercase text-[#B8965A] block mb-4" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-2xl font-light text-[#1A1A1A] mb-3" style={{ fontFamily: 'var(--font-canela)' }}>
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#9B8E7E] leading-[1.8]" style={{ fontFamily: 'var(--font-suisse-works)' }}>
                    {value.desc}
                  </p>
                </motion.div>
              ))}
            </div>
            <motion.div variants={lineReveal} className="h-px bg-[#1A1A1A]/10 mt-16" />
          </motion.div>
        </div>
      </section>

      {/* ── Visit Section — Asymmetric ── */}
      <section id="visit" className="px-6 md:px-16 py-32 md:py-44 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-8">
          {/* Left — Contact */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-5"
          >
            <motion.p
              variants={reveal}
              custom={0}
              className="text-[11px] tracking-[0.5em] uppercase text-[#B8965A] mb-5"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Plan Your Visit
            </motion.p>
            <motion.h2
              variants={reveal}
              custom={1}
              className="text-5xl md:text-6xl font-thin tracking-[-0.02em] mb-16 text-[#1A1A1A]"
              style={{ fontFamily: 'var(--font-canela)' }}
            >
              Come<br />See Us
            </motion.h2>

            <motion.div variants={reveal} custom={2} className="space-y-10">
              <div className="flex items-start gap-5">
                <div className="w-8 h-8 flex items-center justify-center border border-[#1A1A1A]/10 shrink-0">
                  <MapPin className="w-4 h-4 text-[#337045]" />
                </div>
                <div>
                  <p className="text-[11px] text-[#9B8E7E] mb-1.5 tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-suisse-neue)' }}>Location</p>
                  <p className="text-[#1A1A1A]/60 text-sm leading-[1.8]" style={{ fontFamily: 'var(--font-suisse-works)' }}>
                    42 Victoria Island Crescent<br />Lagos, Nigeria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-8 h-8 flex items-center justify-center border border-[#1A1A1A]/10 shrink-0">
                  <Clock className="w-4 h-4 text-[#337045]" />
                </div>
                <div>
                  <p className="text-[11px] text-[#9B8E7E] mb-1.5 tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-suisse-neue)' }}>Hours</p>
                  <p className="text-[#1A1A1A]/60 text-sm leading-[1.8]" style={{ fontFamily: 'var(--font-suisse-works)' }}>
                    Tuesday &ndash; Saturday: 10am &ndash; 7pm<br />
                    Sunday: 12pm &ndash; 5pm<br />
                    Monday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-8 h-8 flex items-center justify-center border border-[#1A1A1A]/10 shrink-0">
                  <Mail className="w-4 h-4 text-[#337045]" />
                </div>
                <div>
                  <p className="text-[11px] text-[#9B8E7E] mb-1.5 tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-suisse-neue)' }}>Contact</p>
                  <p className="text-[#1A1A1A]/60 text-sm" style={{ fontFamily: 'var(--font-suisse-works)' }}>hello@petartgallery.com</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-2" />

          {/* Right — Newsletter */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-5 flex flex-col justify-center"
          >
            <motion.p
              variants={reveal}
              custom={0}
              className="text-[11px] tracking-[0.5em] uppercase text-[#B8965A] mb-5"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Stay Connected
            </motion.p>
            <motion.h3
              variants={reveal}
              custom={1}
              className="text-2xl md:text-3xl font-light mb-6 text-[#1A1A1A] leading-[1.4]"
              style={{ fontFamily: 'var(--font-canela)' }}
            >
              Join our mailing list for exhibition previews and cultural events.
            </motion.h3>
            <motion.div variants={reveal} custom={2} className="mt-4 flex gap-0">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent border border-[#1A1A1A]/15 px-5 py-3.5 text-sm text-[#1A1A1A] placeholder:text-[#9B8E7E]/50 focus:outline-none focus:border-[#B8965A] transition-colors duration-500"
                style={{ fontFamily: 'var(--font-suisse-neue)' }}
              />
              <button
                className="px-7 py-3.5 bg-[#337045] text-[#FAFAF7] text-[12px] tracking-[0.15em] uppercase hover:bg-[#15353D] transition-colors duration-500 shrink-0"
                style={{ fontFamily: 'var(--font-suisse-neue)' }}
              >
                Subscribe
              </button>
            </motion.div>
            <motion.p
              variants={reveal}
              custom={3}
              className="mt-4 text-xs text-[#9B8E7E]/50"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              No spam. Unsubscribe anytime.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Footer — Minimal editorial ── */}
      <footer className="px-6 md:px-16 py-10 bg-[#15353D]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <span
              className="text-[13px] tracking-[0.25em] uppercase text-[#FAFAF7]/60"
              style={{ fontFamily: 'var(--font-suisse-neue)' }}
            >
              Pet Art Gallery
            </span>

            <div className="flex items-center gap-8">
              <a href="#" className="text-[#FAFAF7]/30 hover:text-[#B8965A] transition-colors duration-500">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="text-[#FAFAF7]/30 hover:text-[#B8965A] transition-colors duration-500">
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            <p className="text-[11px] text-[#FAFAF7]/20 tracking-[0.15em]" style={{ fontFamily: 'var(--font-suisse-neue)' }}>
              &copy; 2026 All rights reserved
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
