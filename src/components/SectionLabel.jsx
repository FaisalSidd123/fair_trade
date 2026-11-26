import { useLayoutEffect, useRef } from 'react'
import { gsap, EASE } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

/** "(03) — THE COLLECTION" mono label with a gold thread line that draws in. */
export default function SectionLabel({ index, title, tone = 'light', className = '' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const st = { trigger: ref.current, start: 'top 92%', once: true }
      gsap.from('.sl-text', { opacity: 0, y: 12, duration: 0.9, ease: EASE, scrollTrigger: st })
      gsap.from('.sl-line', { scaleX: 0, duration: 1.3, ease: EASE, delay: 0.15, scrollTrigger: st })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className={`flex items-center gap-4 ${className}`}>
      <p className={`sl-text label-mono ${tone === 'dark' ? 'text-muted-dark' : 'text-muted'}`}>
        <span className={tone === 'dark' ? 'text-thread-gold' : 'text-madder'}>({index})</span> — {title}
      </p>
      <span aria-hidden="true" className="sl-line block h-px w-14 origin-left bg-thread-gold sm:w-24" />
    </div>
  )
}
