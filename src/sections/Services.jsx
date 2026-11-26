import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useScrollTo } from '../hooks/useLenis'
import SectionLabel from '../components/SectionLabel'
import SplitText from '../components/SplitText'
import RevealImage from '../components/RevealImage'
import { servicesIntro } from '../data/content'
import { services } from '../data/services'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Dark section. Left: sticky numbered list. Right: scrolling panels.
 * The list item matching the panel in view is highlighted with a gold thread.
 */
export default function Services() {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const scrollTo = useScrollTo()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.service-panel').forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={root} className="on-dark bg-loom-ink py-28 text-raw-cotton lg:py-40" aria-labelledby="services-title">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="04" title={servicesIntro.label} tone="dark" />
            <SplitText id="services-title" text={servicesIntro.heading} className="type-display mt-8" />
          </div>
          <p className="max-w-md self-end text-muted-dark lg:col-span-4 lg:col-start-9">{servicesIntro.body}</p>
        </div>

        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-8">
          {/* Sticky index */}
          <div className="hidden lg:col-span-5 lg:block">
            <ol className="sticky top-32 space-y-1" aria-label="Services">
              {services.map((s, i) => {
                const on = i === active
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(`#service-${s.id}`, { offset: -120 })}
                      aria-current={on ? 'true' : undefined}
                      className={`group flex w-full items-center gap-5 py-2.5 text-left transition-opacity duration-700 ease-loom ${
                        on ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-px w-10 shrink-0 origin-left bg-thread-gold transition-transform duration-700 ease-loom ${
                          on ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                      <span className="label-mono w-6 shrink-0 text-thread-gold">{pad(i + 1)}</span>
                      <span className="font-display text-[clamp(1.4rem,2vw,2.1rem)] leading-[1.15] tracking-[-0.012em] [word-spacing:0.05em]">{s.title}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Panels */}
          <div className="space-y-20 lg:col-span-6 lg:col-start-7 lg:space-y-0">
            {services.map((s, i) => (
              <article
                key={s.id}
                id={`service-${s.id}`}
                className="service-panel flex flex-col justify-center lg:min-h-[85vh] lg:py-16"
                aria-labelledby={`service-${s.id}-title`}
              >
                <RevealImage image={s.image} className="aspect-[4/3] w-full rounded-[2px]" sizes="(min-width: 1024px) 45vw, 100vw" />
                <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start">
                  <div>
                    <p className="label-mono text-thread-gold">
                      Service {pad(i + 1)} / {pad(services.length)}
                    </p>
                    <h3 id={`service-${s.id}-title`} className="mt-3 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.1]">
                      {s.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-muted-dark">{s.description}</p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-x-6 gap-y-2 border-t border-dashed border-raw-cotton/20 pt-5 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-baseline gap-3 label-mono text-[11px] text-raw-cotton/85">
                      <span aria-hidden="true" className="text-thread-gold">✕</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
