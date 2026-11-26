import { useLayoutEffect, useRef } from 'react'
import { gsap, EASE } from '../lib/gsap'
import { imgSrcSet, imgUrl } from '../lib/img'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

/**
 * Image that reveals with a bottom-to-top clip-path wipe + a 1.15 -> 1 scale.
 * The container needs a size (height or aspect ratio) from `className`.
 * `hoverClassName` is applied to an inner wrapper so CSS hover zooms don't
 * fight with the GSAP transform on the <img>.
 */
export default function RevealImage({
  image,
  className = '',
  hoverClassName = '',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  eager = false,
  reveal = true,
  start = 'top 88%',
}) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (!reveal) return
    const el = ref.current
    const ctx = gsap.context(() => {
      const st = { trigger: el, start, once: true }
      if (prefersReducedMotion()) {
        gsap.from(el, { opacity: 0, duration: 0.8, ease: 'power1.out', scrollTrigger: st })
        return
      }
      gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: EASE, scrollTrigger: st })
      gsap.fromTo('img', { scale: 1.15 }, { scale: 1, duration: 1.6, ease: EASE, scrollTrigger: st })
    }, el)
    return () => ctx.revert()
  }, [reveal, start])

  return (
    <div ref={ref} className={`relative overflow-hidden bg-greige ${className}`}>
      <div className={`absolute inset-0 ${hoverClassName}`}>
        <img
          src={imgUrl(image.src, 1200)}
          srcSet={imgSrcSet(image.src)}
          sizes={sizes}
          alt={image.alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}
