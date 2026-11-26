import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

/**
 * Infinite marquee. Children are rendered twice and the track slides by 50%.
 * Make sure one copy of the children is at least as wide as the viewport.
 *
 * @param duration  seconds for one full loop
 * @param reverse   move left-to-right instead
 * @param velocity  speed up slightly with scroll velocity
 */
export default function Marquee({ children, duration = 40, reverse = false, velocity = true, className = '', label }) {
  const root = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: 'none', repeat: -1 },
      )

      if (velocity) {
        let settle
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 900, 2.5)
            gsap.to(tween, { timeScale: boost, duration: 0.3, ease: 'power2.out', overwrite: true })
            settle?.kill()
            settle = gsap.delayedCall(0.2, () =>
              gsap.to(tween, { timeScale: 1, duration: 1.2, ease: 'power2.out', overwrite: true }),
            )
          },
        })
      }
    }, root)
    return () => ctx.revert()
  }, [duration, reverse, velocity])

  return (
    <div ref={root} className={`overflow-hidden ${className}`} role={label ? 'region' : undefined} aria-label={label}>
      <div ref={track} className="flex w-max will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
