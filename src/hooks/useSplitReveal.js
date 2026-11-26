import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, EASE } from '../lib/gsap'
import { prefersReducedMotion } from './useReducedMotion'

/**
 * Line-by-line masked text reveal.
 *
 * Works with markup produced by <SplitText> (each word is
 * `.word-mask > .word-inner`). Words are grouped into visual lines at play time
 * (by their offsetTop) so every word on a line rises together, and each line
 * follows the previous with a 0.08s stagger. Because nothing is re-wrapped in
 * the DOM, resizing after the reveal is always safe.
 *
 * @param ref       element containing .word-inner spans
 * @param options   { active, scroll, delay, start, stagger }
 *   - scroll: true  -> plays when the element scrolls into view
 *   - scroll: false -> plays as soon as `active` becomes true (e.g. hero after loader)
 */
export function useSplitReveal(ref, { active = true, scroll = true, delay = 0, start = 'top 86%', stagger = 0.08 } = {}) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = prefersReducedMotion()

    const ctx = gsap.context((self) => {
      const words = gsap.utils.toArray(el.querySelectorAll('.word-inner'))

      if (reduced) gsap.set(el, { opacity: 0 })
      else gsap.set(words, { yPercent: 115 })

      const play = () =>
        self.add(() => {
          if (reduced) {
            gsap.to(el, { opacity: 1, duration: 0.8, ease: 'power1.out', delay })
            return
          }
          const tops = words.map((w) => Math.round(w.parentElement.offsetTop))
          const lines = [...new Set(tops)].sort((a, b) => a - b)
          gsap.to(words, {
            yPercent: 0,
            duration: 1.2,
            ease: EASE,
            delay,
            stagger: (i) => lines.indexOf(tops[i]) * stagger,
          })
        })

      if (scroll) ScrollTrigger.create({ trigger: el, start, once: true, onEnter: play })
      else if (active) play()
    }, el)

    return () => ctx.revert()
  }, [ref, active, scroll, delay, start, stagger])
}
