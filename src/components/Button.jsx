import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useScrollTo } from '../hooks/useLenis'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

const canMagnet = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !prefersReducedMotion()

export function Arrow({ className = '' }) {
  return (
    <svg className={className} width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

const VARIANTS = {
  primary:
    'btn-stitch rounded-full bg-madder text-raw-cotton hover:bg-madder-deep transition-colors duration-500 font-semibold',
  ghost:
    'btn-stitch rounded-full border border-current transition-colors duration-500 font-semibold hover:bg-loom-ink hover:text-raw-cotton',
  link: 'group font-semibold',
}

const SIZES = {
  sm: 'h-11 px-5 text-[0.9rem]',
  md: 'h-14 px-7 text-[0.95rem]',
}

/**
 * Button / link.
 * - `to="#section"` smooth-scrolls with Lenis (offset -80)
 * - `href` is a normal link
 * - otherwise renders a <button>
 * Primary buttons are magnetic on fine pointers and get a running stitch on hover.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  onClick,
  magnetic = variant === 'primary',
  className = '',
  ...rest
}) {
  const scrollTo = useScrollTo()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 16, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 200, damping: 16, mass: 0.6 })

  const onMouseMove = (e) => {
    if (!magnetic || !canMagnet()) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  const onMouseLeave = () => {
    x.set(0)
    y.set(0)
  }
  const handleClick = (e) => {
    if (to) {
      e.preventDefault()
      scrollTo(to)
    }
    onClick?.(e)
  }

  const isLink = Boolean(to || href)
  const Comp = isLink ? motion.a : motion.button
  const linkProps = isLink ? { href: href ?? to } : { type }
  const isPill = variant !== 'link'
  const radius = size === 'sm' ? 18 : 24

  return (
    <Comp
      {...linkProps}
      {...rest}
      onClick={handleClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ x: sx, y: sy }}
      className={`relative inline-flex items-center justify-center gap-3 whitespace-nowrap ${VARIANTS[variant]} ${
        isPill ? SIZES[size] : ''
      } ${className}`}
    >
      {isPill && (
        <svg className="stitch-ring pointer-events-none absolute inset-[4px] h-[calc(100%-8px)] w-[calc(100%-8px)] overflow-visible" aria-hidden="true">
          <rect x="0" y="0" width="100%" height="100%" rx={radius} ry={radius} fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}
      {variant === 'link' ? (
        <>
          <span className="thread-link">{children}</span>
          <Arrow className="transition-transform duration-500 ease-loom group-hover:translate-x-1.5" />
        </>
      ) : (
        <span className="relative inline-flex items-center gap-3">{children}</span>
      )}
    </Comp>
  )
}
