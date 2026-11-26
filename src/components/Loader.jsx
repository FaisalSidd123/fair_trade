import { LogoMark } from './Logo'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { useLenis } from '../hooks/useLenis'
import { loader as copy } from '../data/content'
import { letters as splitLetters } from '../lib/text'

const SESSION_KEY = 'ft-intro-played'

// Curved "hem" under the panel: flat at rest, droops in the middle as the cloth lifts.
const HEM_FLAT = 'M0,0 L100,0 L100,0 Q50,0 0,0 Z'
const HEM_CURVED = 'M0,0 L100,0 L100,0 Q50,100 0,0 Z'

const readPlayed = () => {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * "The Weave" intro.
 * Warp lines draw down -> weft lines pass across -> grid fades -> wordmark +
 * counter -> panel lifts away like cloth pulled off a table.
 * Later visits in the same session get a short 0.6s fade instead.
 *
 * onReveal   fires as the panel starts leaving (hero lines slide in)
 * onComplete fires when the loader can unmount
 */
export default function Loader({ onReveal, onComplete }) {
  const root = useRef(null)
  const lenis = useLenis()
  const callbacks = useRef({ onReveal, onComplete })
  const [short] = useState(readPlayed)
  const [isMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)

  useEffect(() => {
    callbacks.current = { onReveal, onComplete }
  })

  // Lock scrolling while the intro plays
  useEffect(() => {
    lenis?.stop()
    document.documentElement.classList.add('is-loading')
    return () => {
      lenis?.start()
      document.documentElement.classList.remove('is-loading')
    }
  }, [lenis])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem(SESSION_KEY, '1')
          } catch {
            /* private mode */
          }
          callbacks.current.onComplete?.()
        },
      })

      if (short) {
        tl.call(() => callbacks.current.onReveal?.(), null, 0.1)
        tl.to(root.current, { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, 0)
        return
      }

      const counterEl = root.current.querySelector('.loader-count')
      const counter = { v: 0 }

      tl.from('.loader-meta', { opacity: 0, duration: 0.6, ease: 'power2.out' }, 0)
        // 1. warp threads draw top -> bottom
        .from('.warp', { scaleY: 0, duration: 0.8, ease: 'power3.inOut', stagger: 0.028 }, 0)
        // 2. weft threads pass left -> right
        .from('.weft', { scaleX: 0, duration: 0.7, ease: 'power3.inOut', stagger: 0.045 }, 0.5)
        // 3. grid recedes, wordmark rises letter by letter
        .to('.loom-grid', { opacity: 0.12, duration: 0.6, ease: 'power2.out' }, 1.2)
        .from('.wm-letter', { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.045 }, 1.15)
        .to(counter, {
          v: 100,
          duration: 1.95,
          ease: 'power1.inOut',
          onUpdate: () => (counterEl.textContent = String(Math.round(counter.v)).padStart(3, '0')),
        }, 0)
        // 4. lift the cloth
        .addLabel('exit', 2.0)
        .to('.loader-content', { yPercent: -30, opacity: 0, duration: 0.6, ease: 'power3.in' }, 'exit')
        .to('.loader-hem path', { attr: { d: HEM_CURVED }, duration: 0.5, ease: 'power2.in' }, 'exit')
        .to(root.current, { y: () => -window.innerHeight * 1.3, duration: 1.0, ease: 'power4.inOut' }, 'exit')
        .to('.loader-hem path', { attr: { d: HEM_FLAT }, duration: 0.5, ease: 'power2.out' }, 'exit+=0.5')
        // 5. hero lines slide up as the loader leaves
        .call(() => callbacks.current.onReveal?.(), null, 'exit+=0.35')

      if (isMobile) tl.timeScale(1.6) // < 2s on phones
    }, root)

    return () => ctx.revert()
  }, [short, isMobile])

  const warps = isMobile ? 9 : 22
  const wefts = isMobile ? 9 : 12
  const letters = splitLetters(copy.wordmark)

  return (
    <div ref={root} className="fixed inset-0 z-[80] text-raw-cotton" role="status" aria-label="Loading Fair Trade">
      <div className="on-dark absolute inset-0 overflow-hidden bg-loom-ink">
        {!short && (
          <div className="loom-grid absolute inset-0" aria-hidden="true">
            {Array.from({ length: warps }, (_, i) => (
              <span
                key={`w${i}`}
                className="warp absolute top-0 h-full w-px origin-top bg-thread-gold/70"
                style={{ left: `${((i + 1) / (warps + 1)) * 100}%` }}
              />
            ))}
            {Array.from({ length: wefts }, (_, i) => (
              <span
                key={`f${i}`}
                className="weft absolute left-0 h-px w-full origin-left bg-thread-gold/45"
                style={{ top: `${((i + 1) / (wefts + 1)) * 100}%` }}
              />
            ))}
          </div>
        )}

        <div className="loader-content absolute inset-0 grid place-items-center">
          <p className="flex items-center gap-[0.12em] font-display text-[clamp(2.75rem,10vw,8.5rem)] font-semibold uppercase leading-none tracking-[-0.02em]" aria-hidden="true">
            <span className="inline-flex overflow-hidden">
              <LogoMark className="wm-letter h-[0.72em] w-auto shrink-0" />
            </span>
            <span>
            {letters.map((l, i) => (
              <span key={i} className="inline-block overflow-hidden align-top">
                <span className={`wm-letter inline-block ${l.em ? 'text-thread-gold' : ''}`}>{l.ch}</span>
              </span>
            ))}
            </span>
          </p>
        </div>

        <div className="loader-meta absolute inset-x-0 bottom-0 flex items-end justify-between p-5 label-mono text-muted-dark sm:p-8">
          <span>{copy.caption}</span>
          <span>{copy.place}</span>
          <span className="text-thread-gold">
            <span className="loader-count tabular-nums">{short ? '100' : '000'}</span>
          </span>
        </div>
      </div>

      {/* cloth hem */}
      <svg
        className="loader-hem absolute left-0 top-full h-[18vh] w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={HEM_FLAT} fill="#1C1B19" />
      </svg>
    </div>
  )
}
