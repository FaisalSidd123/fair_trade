import { useLayoutEffect, useRef } from 'react'
import { gsap, EASE } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import SectionLabel from '../components/SectionLabel'
import SplitText from '../components/SplitText'
import CountUp from '../components/CountUp'
import { imgSrcSet, imgUrl } from '../lib/img'
import { quality } from '../data/content'

// Bento placement for each small tile (6-column grid on desktop)
const LAYOUT = {
  inline: 'lg:col-span-2',
  aql: 'lg:col-span-1 lg:row-span-2',
  wash: 'lg:col-span-2',
  color: 'lg:col-span-2',
  fit: 'lg:col-span-2',
}

function Tile({ tile, n, className = '' }) {
  return (
    <div className={`q-tile relative flex min-h-[220px] flex-col justify-between gap-10 bg-raw-cotton p-6 lg:p-7 ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <span className="label-mono text-madder">{String(n).padStart(2, '0')}</span>
        <span aria-hidden="true" className="weave-swatch block h-8 w-8 rounded-full border border-loom-ink/15" />
      </div>
      <div>
        <h3 className="text-[clamp(1.4rem,1.9vw,1.85rem)] leading-[1.1]">{tile.title}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{tile.text}</p>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-2 border border-dashed border-loom-ink/12" />
    </div>
  )
}

export default function Quality() {
  const grid = useRef(null)
  const [inline, aql, wash, color, fit] = quality.tiles

  // Tiles wipe in from the bottom, staggered
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: grid.current, start: 'top 78%', once: true }
      if (prefersReducedMotion()) {
        gsap.from('.q-tile', { opacity: 0, duration: 0.8, stagger: 0.08, scrollTrigger: st })
        return
      }
      gsap.fromTo(
        '.q-tile',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: EASE, stagger: 0.12, scrollTrigger: st },
      )
      gsap.fromTo('.q-feature img', { scale: 1.15 }, { scale: 1, duration: 1.8, ease: EASE, scrollTrigger: st })
    }, grid)
    return () => ctx.revert()
  }, [])

  return (
    <section id="quality" className="bg-greige py-28 lg:py-40" aria-labelledby="quality-title">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="06" title={quality.label} />
            <SplitText id="quality-title" text={quality.heading} className="type-display mt-8" />
          </div>
          <p className="max-w-md self-end text-muted lg:col-span-4 lg:col-start-9">{quality.body}</p>
        </div>

        <div ref={grid} className="mt-16 grid gap-3 sm:grid-cols-2 lg:mt-24 lg:grid-cols-6 lg:grid-rows-[minmax(250px,auto)_minmax(250px,auto)_minmax(230px,auto)]">
          {/* Feature tile */}
          <figure className="q-tile q-feature relative min-h-[420px] overflow-hidden bg-loom-ink sm:col-span-2 lg:col-span-3 lg:row-span-2">
            <img
              src={imgUrl(quality.feature.image.src, 1400)}
              srcSet={imgSrcSet(quality.feature.image.src)}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt={quality.feature.image.alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-loom-ink/85 via-loom-ink/25 to-transparent" />
            <figcaption className="on-dark absolute inset-x-0 bottom-0 p-6 text-raw-cotton lg:p-10">
              <p className="label-mono text-thread-gold">{quality.feature.tag}</p>
              <h3 className="mt-3 text-[clamp(2.25rem,4vw,4rem)] leading-[1]">{quality.feature.title}</h3>
            </figcaption>
          </figure>

          <Tile tile={inline} n={1} className={LAYOUT.inline} />
          <Tile tile={aql} n={2} className={LAYOUT.aql} />

          {/* Stat tile */}
          <div className="q-tile on-dark relative flex min-h-[220px] flex-col justify-between gap-8 bg-loom-ink p-6 text-raw-cotton lg:col-span-2 lg:p-7">
            <span aria-hidden="true" className="weave-swatch pointer-events-none absolute inset-0 opacity-50" />
            <span className="relative label-mono text-thread-gold">Monthly</span>
            <p className="relative">
              <span className="block font-display text-[clamp(3rem,5vw,4.75rem)] leading-none tracking-[-0.03em]">
                <CountUp value={quality.stat.value} suffix={quality.stat.suffix} />
              </span>
              <span className="mt-3 block label-mono text-muted-dark">{quality.stat.label}</span>
            </p>
          </div>

          <Tile tile={wash} n={3} className={LAYOUT.wash} />
          <Tile tile={color} n={4} className={LAYOUT.color} />
          <Tile tile={fit} n={5} className={`sm:col-span-2 ${LAYOUT.fit}`} />
        </div>
      </div>
    </section>
  )
}
