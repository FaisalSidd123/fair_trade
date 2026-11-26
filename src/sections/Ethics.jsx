import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { imgSrcSet, imgUrl } from '../lib/img'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import SectionLabel from '../components/SectionLabel'
import SplitText from '../components/SplitText'
import { ethics } from '../data/content'

// Thin line icons, one per commitment
const ICONS = {
  wages: (
    <>
      <path d="M16 4l10 4v7c0 6.5-4.3 11.2-10 13-5.7-1.8-10-6.5-10-13V8z" />
      <path d="M11.5 16l3.2 3.2 6-6.4" />
    </>
  ),
  audits: (
    <>
      <rect x="7" y="6" width="18" height="22" rx="1.5" />
      <path d="M12 6V4h8v2M11 13h10M11 18h10M11 23h6" />
    </>
  ),
  materials: (
    <>
      <path d="M6 26C6 14 14 6 26 6c0 12-8 20-20 20z" />
      <path d="M6 26L18 14" />
    </>
  ),
  partnerships: (
    <>
      <circle cx="12" cy="16" r="7" />
      <circle cx="20" cy="16" r="7" />
    </>
  ),
}

export default function Ethics() {
  const frame = useRef(null)

  // The image opens up from an inset card to full bleed as it scrolls in
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const st = { trigger: frame.current, start: 'top 95%', end: 'top 10%', scrub: 0.6 }
      gsap.fromTo(
        frame.current,
        { clipPath: 'inset(10% 14% 10% 14% round 24px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: st },
      )
      gsap.fromTo('.ethics-img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: st })
    }, frame)
    return () => ctx.revert()
  }, [])

  return (
    <section id="ethics" className="py-28 lg:py-40" aria-labelledby="ethics-title">
      {/* Certifications: to be added by client. Do not mention or imply any certification here until confirmed. */}
      <div className="container-x">
        <SectionLabel index="07" title={ethics.label} />
      </div>

      <div ref={frame} className="on-dark relative mt-12 h-[88svh] min-h-[560px] overflow-hidden bg-loom-ink text-raw-cotton lg:mt-16">
        <img
          src={imgUrl(ethics.image.src, 2000)}
          srcSet={imgSrcSet(ethics.image.src)}
          sizes="100vw"
          alt={ethics.image.alt}
          loading="lazy"
          decoding="async"
          className="ethics-img absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-loom-ink/90 via-loom-ink/50 to-loom-ink/5" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-12 lg:pb-20">
          <SplitText id="ethics-title" text={ethics.heading} className="type-display max-w-5xl" />
          <p className="mt-6 max-w-xl text-raw-cotton/90 lg:text-[1.15rem]">{ethics.body}</p>
        </div>
      </div>

      <div className="container-x">
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {ethics.commitments.map((c) => (
            <li key={c.id} className="border-t border-loom-ink/20 pt-6">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-indigo"
                aria-hidden="true"
              >
                {ICONS[c.id]}
              </svg>
              <h3 className="mt-5 text-[1.5rem] leading-[1.15]">{c.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
