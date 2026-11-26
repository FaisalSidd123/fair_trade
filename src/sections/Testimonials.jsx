import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_CURVE } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionLabel from '../components/SectionLabel'
import { testimonialsIntro } from '../data/content'
import { testimonials } from '../data/testimonials'

const pad = (n) => String(n).padStart(2, '0')

function ArrowButton({ dir, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group grid h-14 w-14 place-items-center rounded-full border border-loom-ink/25 transition-colors duration-500 ease-loom hover:border-loom-ink hover:bg-loom-ink hover:text-raw-cotton"
    >
      <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true" className={dir === 'prev' ? 'rotate-180' : ''}>
        <path d="M0 6h18M13 1l5 5-5 5" stroke="currentColor" strokeWidth="1.3" className="transition-transform duration-500 ease-loom" />
      </svg>
    </button>
  )
}

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const t = testimonials[index]
  const go = (step) => setIndex((i) => (i + step + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="py-28 lg:py-40" aria-labelledby="testimonials-title" aria-roledescription="carousel">
      <div className="container-x">
        <SectionLabel index="09" title={testimonialsIntro.label} />
        <h2 id="testimonials-title" className="sr-only">
          What our clients say
        </h2>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12">
          <span aria-hidden="true" className="accent-serif !text-thread-gold text-[8rem] leading-[0.7] lg:col-span-1 lg:text-[10rem]">
            “
          </span>

          <div className="lg:col-span-10" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: reduced ? 0 : 24, filter: reduced ? 'none' : 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE_CURVE } }}
                exit={{ opacity: 0, y: reduced ? 0 : -16, filter: reduced ? 'none' : 'blur(6px)', transition: { duration: 0.45, ease: EASE_CURVE } }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${testimonials.length}`}
              >
                <blockquote className="font-display text-[clamp(1.75rem,3.4vw,3.25rem)] font-normal leading-[1.2] tracking-[-0.015em] [word-spacing:0.05em]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 label-mono">
                  <span className="text-loom-ink">{t.name}</span>
                  <span aria-hidden="true" className="text-madder">✕</span>
                  <span className="text-muted">{t.role}</span>
                  <span aria-hidden="true" className="text-madder">✕</span>
                  <span className="text-muted">{t.company}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="mt-14 flex items-center gap-6 border-t border-loom-ink/15 pt-8">
              <ArrowButton dir="prev" label={testimonialsIntro.prev} onClick={() => go(-1)} />
              <ArrowButton dir="next" label={testimonialsIntro.next} onClick={() => go(1)} />
              <p className="ml-auto label-mono text-muted" aria-hidden="true">
                <span className="text-loom-ink">{pad(index + 1)}</span> / {pad(testimonials.length)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
