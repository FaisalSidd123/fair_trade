/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { prefersReducedMotion, useReducedMotion } from './useReducedMotion'

const LenisContext = createContext(null)

/**
 * Creates a single Lenis instance and syncs it with GSAP's ticker + ScrollTrigger.
 * Disabled entirely when the user prefers reduced motion (native scroll is used).
 */
export function SmoothScrollProvider({ children }) {
  const reduced = useReducedMotion()
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    if (reduced) return

    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    instance.on('scroll', ScrollTrigger.update)

    const raf = (time) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance)

    return () => {
      gsap.ticker.remove(raf)
      instance.destroy()
      setLenis(null)
    }
  }, [reduced])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

/** The Lenis instance (null when reduced motion is on or before mount). */
export function useLenis() {
  return useContext(LenisContext)
}

/**
 * Scroll helper used by every nav link / CTA.
 * `target` can be a selector ('#contact'), an element, or a number (0 = top).
 * Uses lenis.scrollTo(target, { offset: -80 }) and falls back to native scroll.
 */
export function useScrollTo() {
  const lenis = useLenis()

  return useCallback(
    (target, { offset = -80, immediate = false } = {}) => {
      const el =
        typeof target === 'string' ? document.querySelector(target) : typeof target === 'number' ? null : target

      if (lenis) {
        lenis.scrollTo(el ?? target, { offset: typeof target === 'number' ? 0 : offset, immediate })
      } else {
        const top = el ? el.getBoundingClientRect().top + window.scrollY + offset : Number(target) || 0
        window.scrollTo({ top, behavior: prefersReducedMotion() || immediate ? 'auto' : 'smooth' })
      }

      // Move keyboard focus to the destination for screen reader + keyboard users
      if (el) {
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
        el.focus({ preventScroll: true })
      }
    },
    [lenis],
  )
}
