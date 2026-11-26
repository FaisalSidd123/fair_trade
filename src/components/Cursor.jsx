import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

const INTERACTIVE = '[data-cursor], a, button, label, select, summary, input, textarea'

/**
 * Desktop-only cursor: a dot + a trailing ring.
 * - ring grows over links/buttons
 * - over [data-cursor="view"] (product cards) it becomes a "VIEW" bubble
 * Disabled on touch devices and for reduced motion.
 */
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const view = useRef(null)
  const [enabled] = useState(
    () => window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion(),
  )

  useEffect(() => {
    if (!enabled) return
    const html = document.documentElement
    html.classList.add('has-cursor')

    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
    const ringX = gsap.quickTo([ring.current, view.current], 'x', { duration: 0.55, ease: 'power3' })
    const ringY = gsap.quickTo([ring.current, view.current], 'y', { duration: 0.55, ease: 'power3' })

    let state = ''
    const setState = (next) => {
      if (next === state) return
      state = next
      if (next) html.dataset.cursor = next
      else delete html.dataset.cursor
    }

    const onMove = (e) => {
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
      html.classList.add('cursor-visible')
    }
    const onOver = (e) => {
      const t = e.target.closest?.(INTERACTIVE)
      if (!t) return setState('')
      if (t.dataset.cursor) return setState(t.dataset.cursor)
      if (t.matches('input:not([type="file"]), textarea')) return setState('text')
      setState('link')
    }
    const onLeave = () => html.classList.remove('cursor-visible')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      html.classList.remove('has-cursor', 'cursor-visible')
      delete html.dataset.cursor
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true">
      <div ref={ring} className="cursor-el cursor-ring-wrap">
        <div className="cursor-ring" />
      </div>
      <div ref={view} className="cursor-el">
        <div className="cursor-view">VIEW</div>
      </div>
      <div ref={dot} className="cursor-el">
        <div className="cursor-dot" />
      </div>
    </div>
  )
}
