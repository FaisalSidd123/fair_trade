import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** One ease for the whole site. CSS + Framer equivalent lives in EASE_CURVE. */
export const EASE = 'power4.out'
/** cubic-bezier match for Framer Motion / CSS (also --ease in globals.css). */
export const EASE_CURVE = [0.22, 1, 0.36, 1]

gsap.defaults({ ease: EASE, duration: 1.1 })
ScrollTrigger.config({ ignoreMobileResize: true })

/** Re-sort triggers into page order and recalculate (after fonts, images, loader). */
export function refreshScroll() {
  ScrollTrigger.sort()
  ScrollTrigger.refresh()
}

export { gsap, ScrollTrigger }
