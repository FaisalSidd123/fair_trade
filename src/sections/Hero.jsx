import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap, EASE } from '../lib/gsap'
import { rich } from '../lib/text'
import { imgSrcSet, imgUrl } from '../lib/img'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useScrollTo } from '../hooks/useLenis'
import Button, { Arrow } from '../components/Button'
import Marquee from '../components/Marquee'
import { hero } from '../data/content'

/** Small stitched cross used between marquee items. */
function StitchIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true" className="mx-6 shrink-0 text-madder sm:mx-8">
      <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

/** Rotating text badge. */
function Badge() {
  return (
    <div className="relative grid h-[112px] w-[112px] place-items-center rounded-full bg-raw-cotton text-loom-ink shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] xl:h-[128px] xl:w-[128px]">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text style={{ fontFamily: 'var(--font-mono)', fontSize: '8.4px', letterSpacing: '0.2em' }} fill="currentColor">
          <textPath href="#badge-circle">{hero.badge}</textPath>
        </text>
      </svg>
      <svg width="20" height="20" viewBox="0 0 14 14" aria-hidden="true" className="text-madder">
        <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span className="sr-only">{hero.badge}</span>
    </div>
  )
}

/**
 * Hero: one full-bleed photograph framed as a rounded panel (inset from the
 * page like a swatch on a board). Headline sits bottom-left on the image,
 * intro + actions bottom-right, a small "swatch card" floats top-right.
 * Fits the viewport height on desktop; the category marquee runs underneath.
 */
export default function Hero({ introDone }) {
  const root = useRef(null)
  const reduced = useReducedMotion()
  const scrollTo = useScrollTo()

  // Hidden starting state (before paint) for the intro
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.set('.hero-panel', { clipPath: 'inset(6% 4% 6% 4% round 28px)' })
      gsap.set('.hero-bg', { scale: 1.25 })
      gsap.set('.hero-line', { yPercent: 115 })
      gsap.set('.hero-fade', { opacity: 0, y: 20 })
      gsap.set('.hero-card', { opacity: 0, y: 30 })
      gsap.set('.hero-badge', { scale: 0, rotate: -90 })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  // Play once the loader starts leaving
  useEffect(() => {
    if (!introDone || reduced) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: EASE } })
        .to('.hero-panel', { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.5 }, 0)
        .to('.hero-bg', { scale: 1.08, duration: 2.2 }, 0)
        .to('.hero-line', { yPercent: 0, duration: 1.3, stagger: 0.09 }, 0.35)
        .to('.hero-fade', { opacity: 1, y: 0, duration: 1, stagger: 0.07 }, 0.65)
        .to('.hero-card', { opacity: 1, y: 0, duration: 1.1 }, 0.8)
        .to('.hero-badge', { scale: 1, rotate: 0, duration: 1.2 }, 0.9)
    }, root)
    return () => ctx.revert()
  }, [introDone, reduced])

  // Parallax: the photo drifts slower than the page, the content a little faster
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero-bg-wrap', { yPercent: 14, ease: 'none', scrollTrigger: st })
      gsap.to('.hero-content', { yPercent: -10, opacity: 0.2, ease: 'none', scrollTrigger: { ...st } })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  const marqueeItems = [...hero.marquee, ...hero.marquee]
  const [bg, card] = hero.images

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[100svh] flex-col pt-[72px] lg:h-[100svh] lg:min-h-[660px] lg:pt-20"
      aria-labelledby="hero-title"
    >
      <div className="flex min-h-0 flex-1 flex-col px-[clamp(0.75rem,1.4vw,1.5rem)] pb-[clamp(0.75rem,1.4vw,1.5rem)]">
        <div className="hero-panel on-dark relative flex min-h-[560px] flex-1 overflow-hidden rounded-[28px] bg-loom-ink text-raw-cotton lg:min-h-0">
          {/* Photo */}
          <div className="hero-bg-wrap absolute inset-0">
            <img
              src={imgUrl(bg.src, 2000)}
              srcSet={imgSrcSet(bg.src)}
              sizes="100vw"
              alt={bg.alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="hero-bg h-full w-full object-cover"
            />
          </div>
          {/* Legibility washes */}
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(28_27_25/0.92)_0%,rgb(28_27_25/0.55)_38%,rgb(28_27_25/0.05)_70%)]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgb(28_27_25/0.55)_0%,transparent_60%)]" />

          {/* Content */}
          <div className="hero-content relative z-10 flex w-full flex-col justify-between gap-10 p-[clamp(1.25rem,3vw,3.25rem)]">
            {/* Top row */}
            <div className="hero-fade flex items-start justify-between gap-6">
              <p className="flex items-center gap-3 label-mono text-raw-cotton/85">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-thread-gold opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-thread-gold" />
                </span>
                {hero.label}
              </p>
              <p className="hidden label-mono text-raw-cotton/70 md:block">{hero.coords}</p>
            </div>

            {/* Bottom: headline + intro/actions */}
            <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
              <h1 id="hero-title" className="type-hero lg:col-span-8">
                {hero.headline.map((line, i) => (
                  <span key={i} className="line-mask">
                    <span className="hero-line block lg:whitespace-nowrap">{rich(line)}</span>
                  </span>
                ))}
              </h1>

              <div className="flex flex-col gap-7 lg:col-span-4 lg:pb-[0.4em]">
                <p className="hero-fade max-w-[26rem] text-[1.02rem] leading-relaxed text-raw-cotton/80 lg:text-[1.08rem]">{hero.body}</p>
                <div className="hero-fade flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Button to="#contact">{hero.primaryCta}</Button>
                  <Button to="#collection" variant="link" className="text-raw-cotton">
                    {hero.secondaryCta}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Floating swatch card (desktop) */}
          <a
            href="#collection"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#collection')
            }}
            data-cursor="view"
            className="hero-card group absolute right-[clamp(1.25rem,3vw,3.25rem)] top-[clamp(4.5rem,11vh,7rem)] z-20 hidden w-[300px] items-center gap-4 rounded-[20px] border border-raw-cotton/15 bg-loom-ink/45 p-3 pr-5 backdrop-blur-md transition-colors duration-500 hover:bg-loom-ink/65 lg:flex xl:w-[330px]"
          >
            <span className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[14px]">
              <img
                src={imgUrl(card.src, 300)}
                alt=""
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-loom group-hover:scale-110"
              />
            </span>
            <span className="flex min-w-0 flex-col gap-1.5">
              <span className="label-mono text-[0.66rem] text-thread-gold">{hero.cardLabel}</span>
              <span className="font-display text-[1.1rem] leading-[1.15] tracking-[-0.01em]">{hero.cardTitle}</span>
              <span className="flex items-center gap-2 text-[0.82rem] text-raw-cotton/70">
                {hero.cardCta}
                <Arrow className="transition-transform duration-500 ease-loom group-hover:translate-x-1" />
              </span>
            </span>
          </a>

          {/* Badge */}
          <div className="hero-badge absolute right-[clamp(1.25rem,3vw,3.25rem)] top-[clamp(12rem,30vh,17rem)] z-20 hidden xl:block xl:right-[calc(clamp(1.25rem,3vw,3.25rem)+190px)]">
            <Badge />
          </div>
        </div>
      </div>

      <div className="hero-fade border-y border-loom-ink/12 py-3.5">
        <Marquee duration={38} label="Product categories">
          {marqueeItems.map((item, i) => (
            <span key={i} className="flex items-center label-mono text-[0.78rem] text-loom-ink">
              {item}
              <StitchIcon />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
