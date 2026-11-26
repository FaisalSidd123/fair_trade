import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Button from './Button'
import Logo from './Logo'
import { useLenis, useScrollTo } from '../hooks/useLenis'
import { EASE_CURVE } from '../lib/gsap'
import { brand, contactDetails, nav } from '../data/content'


const menuList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
}
const menuItem = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: EASE_CURVE } },
  exit: { y: '110%', transition: { duration: 0.4, ease: [0.55, 0, 1, 0.45] } },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lenis = useLenis()
  const scrollTo = useScrollTo()
  const toggleRef = useRef(null)
  const firstLinkRef = useRef(null)

  // Solid bar after scrolling, hide on scroll down / show on scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 320)
        last = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: stop Lenis, close on Escape, manage focus
  useEffect(() => {
    if (!open) return
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const t = setTimeout(() => firstLinkRef.current?.focus(), 350)
    const toggle = toggleRef.current
    return () => {
      clearTimeout(t)
      lenis?.start()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      toggle?.focus({ preventScroll: true })
    }
  }, [open, lenis])

  const go = (href) => (e) => {
    e.preventDefault()
    if (open) {
      setOpen(false)
      setTimeout(() => scrollTo(href), 80) // wait for Lenis to restart
    } else {
      scrollTo(href)
    }
  }

  const solid = scrolled && !open

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.7, ease: EASE_CURVE }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-500 ${
          solid ? 'border-loom-ink/10 bg-raw-cotton' : 'border-transparent bg-transparent'
        } ${open ? 'text-raw-cotton on-dark' : 'text-loom-ink'}`}
      >
        <nav aria-label="Main" className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
          <a href="#top" onClick={go('#top')} aria-label={`${brand.name}, back to top`}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={go(l.href)} className="thread-link text-[0.95rem]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Button to="#contact" size="sm">
                {nav.cta}
              </Button>
            </span>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-11 items-center gap-3 rounded-full px-2 label-mono lg:hidden"
            >
              <span>{open ? nav.menuClose : nav.menuOpen}</span>
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-loom ${open ? 'top-1.5 rotate-45' : 'top-0.5'}`} />
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-loom ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.9, ease: EASE_CURVE } }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.7, ease: EASE_CURVE, delay: 0.15 } }}
            className="on-dark fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-loom-ink px-[clamp(1.25rem,4vw,4rem)] pb-8 pt-28 text-raw-cotton lg:hidden"
          >
            <span aria-hidden="true" className="weave-swatch pointer-events-none absolute inset-0 opacity-40" />
            <motion.ul variants={menuList} initial="hidden" animate="show" exit="exit" className="relative space-y-1">
              {nav.links.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    ref={i === 0 ? firstLinkRef : undefined}
                    variants={menuItem}
                    href={l.href}
                    onClick={go(l.href)}
                    className="flex items-baseline gap-4 py-1 font-display text-[clamp(2.75rem,11vw,4.5rem)] leading-[1.05]"
                  >
                    <span className="label-mono text-thread-gold">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.8, ease: EASE_CURVE } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="relative mt-12 grid gap-6 border-t border-raw-cotton/20 pt-6 text-sm sm:grid-cols-2"
            >
              <address className="not-italic text-muted-dark">
                {contactDetails.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <div className="space-y-1">
                <a className="block" href={contactDetails.phoneHref}>
                  {contactDetails.phone}
                </a>
                <a className="block" href={`mailto:${contactDetails.email}`}>
                  {contactDetails.email}
                </a>
                <a className="block text-thread-gold" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
                  {contactDetails.whatsappLabel}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
