import { Fragment, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { tokenize } from '../lib/text'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import SectionLabel from '../components/SectionLabel'
import CountUp from '../components/CountUp'
import { manifesto } from '../data/content'

export default function Manifesto() {
  const textRef = useRef(null)
  const words = tokenize(manifesto.text)[0]

  // Words go from 20% to 100% opacity, scrubbed with scroll
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mf-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: textRef.current, start: 'top 78%', end: 'bottom 42%', scrub: 0.6 },
        },
      )
    }, textRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="py-28 lg:py-44" aria-labelledby="about-title">
      <div className="container-x">
        <SectionLabel index="02" title={manifesto.label} className="justify-center" />
        <h2 id="about-title" className="sr-only">
          About Fair Trade
        </h2>

        <p
          ref={textRef}
          className="mx-auto mt-14 max-w-[1100px] text-center font-display text-[clamp(1.65rem,3.4vw,3rem)] font-normal leading-[1.25] tracking-[-0.012em] [word-spacing:0.05em] lg:mt-20"
        >
          {words.map((t, i) => (
            <Fragment key={i}>
              <span className="mf-word">{t.em ? <em>{t.w}</em> : t.w}</span>
              {i < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </p>

        <dl className="mx-auto mt-20 grid max-w-[1100px] border-t border-loom-ink/15 sm:grid-cols-3 lg:mt-28">
          {manifesto.stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse gap-2 border-b border-loom-ink/15 py-8 sm:border-b-0 sm:px-8 sm:py-10 ${
                i > 0 ? 'sm:border-l' : ''
              }`}
            >
              <dt className="label-mono text-muted">{s.label}</dt>
              <dd className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-none tracking-[-0.03em]">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
