import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useScrollTo } from '../hooks/useLenis'
import SectionLabel from '../components/SectionLabel'
import SplitText from '../components/SplitText'
import SwatchCard from '../components/SwatchCard'
import { collection } from '../data/content'
import { products } from '../data/products'

/**
 * Desktop: the section pins and the row of swatch cards scrolls sideways.
 * Mobile / reduced motion: a native swipe carousel with snap points.
 */
export default function Collection() {
  const section = useRef(null)
  const track = useRef(null)
  const row = useRef(null)
  const bar = useRef(null)
  const scrollTo = useScrollTo()
  const scrollToRef = useRef(scrollTo)
  useEffect(() => {
    scrollToRef.current = scrollTo
  }, [scrollTo])

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, track.current.scrollWidth - window.innerWidth)

      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          refreshPriority: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
        },
      })

      // Keyboard users: tabbing to an off-screen card scrolls the page to reveal it
      const onFocus = (e) => {
        const card = e.target.closest('.swatch-card')
        if (!card) return
        section.current.scrollLeft = 0
        const st = tween.scrollTrigger
        const p = gsap.utils.clamp(0, 1, (card.offsetLeft - window.innerWidth * 0.35) / distance())
        scrollToRef.current(st.start + p * (st.end - st.start), { offset: 0 })
      }
      track.current.addEventListener('focusin', onFocus)
      return () => track.current?.removeEventListener('focusin', onFocus)
    })

    mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      const el = row.current
      const onScroll = () => {
        const max = el.scrollWidth - el.clientWidth
        gsap.set(bar.current, { scaleX: max > 0 ? el.scrollLeft / max : 0 })
      }
      onScroll()
      el.addEventListener('scroll', onScroll, { passive: true })
      return () => el.removeEventListener('scroll', onScroll)
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="collection"
      ref={section}
      className="relative overflow-hidden bg-greige py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
      aria-labelledby="collection-title"
    >
      <div ref={track} className="flex flex-col gap-12 lg:w-max lg:flex-row lg:items-center lg:gap-16 lg:pl-[clamp(1.25rem,4vw,4rem)] lg:pr-[8vw]">
        <div className="container-x shrink-0 lg:w-[30vw] lg:max-w-[480px] lg:px-0">
          <SectionLabel index="03" title={collection.label} />
          <SplitText id="collection-title" text={collection.heading} className="type-title mt-8" />
          <p className="mt-6 max-w-md text-muted">{collection.body}</p>
          <p className="mt-10 hidden items-center gap-3 label-mono text-muted lg:flex">
            <span aria-hidden="true" className="block h-px w-10 bg-loom-ink/40" />
            {collection.scrollHint}
          </p>
        </div>

        <div
          ref={row}
          tabIndex={-1}
          className="collection-row flex gap-5 px-[clamp(1.25rem,4vw,4rem)] pb-2 lg:gap-8 lg:px-0"
          aria-label="Product categories"
          role="list"
        >
          {products.map((p, i) => (
            <div role="listitem" key={p.id} className="flex shrink-0 snap-start scroll-ml-5">
              <SwatchCard product={p} index={i} ctaLabel={collection.cardCta} />
            </div>
          ))}
        </div>
      </div>

      {/* progress thread */}
      <div className="container-x mt-10 flex items-center gap-4 lg:absolute lg:inset-x-0 lg:bottom-8 lg:mt-0">
        <span className="label-mono text-muted lg:hidden">{collection.swipeHint}</span>
        <div className="relative h-px flex-1 bg-loom-ink/15" aria-hidden="true">
          <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-thread-gold" style={{ height: 2, top: -0.5 }} />
        </div>
        <span className="label-mono text-muted">{String(products.length).padStart(2, '0')} categories</span>
      </div>
    </section>
  )
}
