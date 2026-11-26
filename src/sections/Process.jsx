import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, EASE } from '../lib/gsap'
import { imgSrcSet, imgUrl } from '../lib/img'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import SectionLabel from '../components/SectionLabel'
import SplitText from '../components/SplitText'
import { processIntro } from '../data/content'
import { processEnd, processSteps } from '../data/process'

/** Builds a loose thread that passes through every node and bulges between them. */
function buildPath(cx, nodes, bulge) {
  let d = `M${cx},0`
  let prev = 0
  nodes.forEach((y, i) => {
    const dy = y - prev
    const side = i % 2 === 0 ? 1 : -1
    const bx = cx + side * bulge
    d += ` C${bx},${prev + dy * 0.3} ${bx},${prev + dy * 0.7} ${cx},${y}`
    prev = y
  })
  return d
}

function Knot() {
  return (
    <svg width="56" height="44" viewBox="0 0 56 44" fill="none" aria-hidden="true" className="process-knot block text-madder">
      <path
        d="M28 0 V14 C20 4 6 6 9 15 C11 22 22 20 28 14 C34 20 45 22 47 15 C50 6 36 4 28 14 C25 22 20 32 15 42 M28 14 C31 22 36 32 41 42"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength="1"
      />
    </svg>
  )
}

export default function Process() {
  const wrap = useRef(null)
  const thread = useRef(null)
  const guide = useRef(null)

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion()
    let length = 0
    let progress = reduced ? 1 : 0

    const build = () => {
      const el = wrap.current
      if (!el) return
      const box = el.getBoundingClientRect()
      const desktop = window.matchMedia('(min-width: 1024px)').matches
      const cx = desktop ? box.width / 2 : 19
      const nodes = gsap.utils
        .toArray(el.querySelectorAll('[data-node]'))
        .map((n) => {
          const r = n.getBoundingClientRect()
          return r.top - box.top + r.height / 2
        })
      const d = buildPath(cx, nodes, desktop ? 56 : 12)
      thread.current.setAttribute('d', d)
      guide.current.setAttribute('d', d)
      length = thread.current.getTotalLength()
      thread.current.style.strokeDasharray = `${length}`
      thread.current.style.strokeDashoffset = `${length * (1 - progress)}`
    }

    build()
    ScrollTrigger.addEventListener('refreshInit', build)

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.utils.toArray('.process-step').forEach((step) =>
          gsap.from(step, { opacity: 0, duration: 0.8, ease: 'power1.out', scrollTrigger: { trigger: step, start: 'top 80%', once: true } }),
        )
        return
      }

      // Thread draws itself, scrubbed
      ScrollTrigger.create({
        trigger: wrap.current,
        start: 'top 62%',
        end: 'bottom 62%',
        scrub: true,
        onUpdate: (self) => {
          progress = self.progress
          thread.current.style.strokeDashoffset = `${length * (1 - progress)}`
        },
      })

      // Each step wakes up when the thread reaches it
      gsap.utils.toArray('.process-step').forEach((step) => {
        const st = { trigger: step.querySelector('[data-node]'), start: 'center 62%', toggleActions: 'play none none reverse' }
        const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: EASE } })
        tl.from(step.querySelector('[data-node]'), { scale: 0, duration: 0.6 })
          .from(step.querySelectorAll('.step-text > *'), { y: 30, opacity: 0, duration: 1, stagger: 0.07 }, 0.05)
          .from(step.querySelector('.step-img'), { opacity: 0, scale: 0.86, duration: 1.2 }, 0.1)
          .from(step.querySelector('.step-img img'), { scale: 1.2, duration: 1.4 }, 0.1)
      })

      const knot = wrap.current.querySelector('.process-knot path')
      gsap.set(knot, { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap
        .timeline({ scrollTrigger: { trigger: '.process-end', start: 'top 70%', toggleActions: 'play none none reverse' } })
        .to(knot, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' })
        .from('.process-end-text', { opacity: 0, y: 16, duration: 1, ease: EASE }, 0.4)
    }, wrap)

    return () => {
      ScrollTrigger.removeEventListener('refreshInit', build)
      ctx.revert()
    }
  }, [])

  return (
    <section id="process" className="py-28 lg:py-40" aria-labelledby="process-title">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="05" title={processIntro.label} />
            <SplitText id="process-title" text={processIntro.heading} className="type-display mt-8" />
          </div>
          <p className="max-w-md self-end text-muted lg:col-span-4 lg:col-start-9">{processIntro.body}</p>
        </div>

        <div ref={wrap} className="relative mt-20 lg:mt-32">
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <path ref={guide} fill="none" stroke="rgb(28 27 25 / 0.16)" strokeWidth="1" strokeDasharray="3 5" />
            <path ref={thread} fill="none" stroke="var(--madder)" strokeWidth="1.6" strokeLinecap="round" />
          </svg>

          <ol className="relative space-y-20 lg:space-y-10">
            {processSteps.map((step, i) => {
              const right = i % 2 === 1
              return (
                <li key={step.id} className="process-step relative grid pl-14 lg:grid-cols-2 lg:gap-x-40 lg:pl-0">
                  <span
                    data-node
                    aria-hidden="true"
                    className="absolute left-[13px] top-2 h-3 w-3 rounded-full border border-madder bg-raw-cotton lg:left-1/2 lg:top-1/2 lg:-ml-1.5 lg:-mt-1.5"
                  />
                  <div className={`step-text lg:self-center ${right ? 'lg:col-start-2 lg:row-start-1' : 'lg:col-start-1 lg:row-start-1 lg:text-right'}`}>
                    <p className="label-mono text-madder">Step {String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-3 text-[clamp(1.9rem,3vw,3rem)] leading-[1.05]">{step.title}</h3>
                    <p className={`mt-3 max-w-sm text-muted ${right ? '' : 'lg:ml-auto'}`}>{step.text}</p>
                  </div>
                  <div
                    className={`mt-6 lg:mt-0 lg:row-start-1 ${right ? 'lg:col-start-1 lg:justify-self-end' : 'lg:col-start-2'}`}
                  >
                    <div className="step-img relative aspect-[4/3] w-full max-w-[300px] overflow-hidden rounded-[2px] bg-greige lg:w-[min(22vw,320px)]">
                      <img
                        src={imgUrl(step.image.src, 700)}
                        srcSet={imgSrcSet(step.image.src)}
                        sizes="(min-width: 1024px) 320px, 300px"
                        alt={step.image.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </li>
              )
            })}

            <li className="process-end relative flex flex-col items-start gap-4 pl-14 pt-0 lg:items-center lg:pl-0">
              <span data-node aria-hidden="true" className="absolute left-[19px] top-0 h-0 w-0 lg:left-1/2" />
              <span className="-ml-[65px] lg:ml-0">
                <Knot />
              </span>
              <p className="process-end-text accent-serif text-[clamp(1.75rem,2.8vw,2.75rem)]">{processEnd}</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
