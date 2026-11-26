import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

const format = (n, prefix, suffix) => `${prefix}${Math.round(n).toLocaleString('en-US')}${suffix}`

/** Number that counts up from 0 the first time it scrolls into view. */
export default function CountUp({ value, prefix = '', suffix = '', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (prefersReducedMotion()) return
    const counter = { v: 0 }
    el.textContent = format(0, prefix, suffix)
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        v: value,
        duration: 2.2,
        ease: 'power3.out',
        onUpdate: () => (el.textContent = format(counter.v, prefix, suffix)),
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })
    return () => {
      ctx.revert()
      el.textContent = format(value, prefix, suffix)
    }
  }, [value, prefix, suffix])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {format(value, prefix, suffix)}
    </span>
  )
}
