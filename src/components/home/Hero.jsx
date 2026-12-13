import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { img } from '../../data/site'

// The three banner images. Swap in your own keys or paths.
const slides = [
  { src: img.hero, alt: 'SKE heritage building, Belagavi' },
  { src: img.arcade, alt: 'Heritage arcade on the SKE campus' },
  { src: img.gazebo, alt: 'Heritage gazebo on the SKE campus' },
]

const INTERVAL = 3000 // ms each banner stays on screen

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()

  // Auto-advance; stops while hovered or focused, and for people who prefer reduced motion
  useEffect(() => {
    if (paused || reduceMotion) return
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL)
    return () => clearInterval(t)
  }, [paused, reduceMotion])

  return (
    <section
      className="relative flex min-h-[640px] overflow-hidden text-white lg:h-[807px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Slideshow: the current image fades in over the previous one */}
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={slides[index].src}
          alt={slides[index].alt}
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: INTERVAL / 1000 + 1, ease: 'linear' },
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchpriority={index === 0 ? 'high' : undefined}
        />
      </AnimatePresence>

      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(90deg, rgba(65,51,60,0.64) 0%, rgba(93,81,66,0.64) 100%)' }}
      />

      {/* Text content: unchanged, stays fixed while the banners change */}
      <div className="wrap relative flex flex-col justify-center pb-10 pt-16 lg:pb-[30px] lg:pt-[60px]">
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[560px] text-[clamp(48px,5.7vw,82px)] font-semibold uppercase leading-[1.075] tracking-[-0.005em]"
        >
          Rooted in Legacy.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-0 mt-9 max-w-[400px] font-display text-[16px] font-light italic leading-[1.6] text-white/95"
        >
          “From school to degree, the South Konkan Education Society has shaped generations of learners in Belagavi
          since 1944.”
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link to="/institutions" className="btn-primary px-[22px]">Explore Institutions</Link>
          <Link to="/admissions" className="btn-white px-[22px]">Admissions</Link>
        </motion.div>
      </div>

      {/* Slide indicators */}
      <div className="absolute inset-x-0 bottom-6 z-10">
        <div className="wrap flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show banner ${i + 1} of ${slides.length}`}
              aria-current={i === index}
              className={`h-[3px] rounded-full transition-all duration-500 ${
                i === index ? 'w-10 bg-white' : 'w-6 bg-white/45 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}