import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useScrollTo } from '../hooks/useLenis'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { brand, contactDetails, footer, loader } from '../data/content'
import { products } from '../data/products'
import { letters as splitLetters } from '../lib/text'
import Logo from '../components/Logo'
import { services } from '../data/services'

function FooterLink({ href, children }) {
  const scrollTo = useScrollTo()
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault()
        scrollTo(href)
      }}
      className="thread-link text-raw-cotton/90 transition-colors hover:text-raw-cotton"
    >
      {children}
    </a>
  )
}

function Column({ title, children }) {
  return (
    <div>
      <h2 className="label-mono text-thread-gold">{title}</h2>
      <ul className="mt-5 space-y-2.5 text-[0.95rem]">{children}</ul>
    </div>
  )
}

export default function Footer() {
  const wordmark = useRef(null)
  const scrollTo = useScrollTo()
  const letters = splitLetters(loader.wordmark)

  // Fit the wordmark to the full width, then reveal it letter by letter on scroll
  useLayoutEffect(() => {
    const el = wordmark.current
    const fit = () => {
      const parent = el.parentElement
      const cs = getComputedStyle(parent)
      const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      el.style.fontSize = '100px'
      const ratio = avail / el.scrollWidth
      el.style.fontSize = `${Math.floor(100 * ratio * 0.995)}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(el.parentElement)

    let ctx
    if (!prefersReducedMotion()) {
      ctx = gsap.context(() => {
        gsap.from('.fw-letter', {
          yPercent: 105,
          ease: 'none',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
        })
      }, el)
    }
    return () => {
      ro.disconnect()
      ctx?.revert()
    }
  }, [])

  return (
    <footer className="on-dark overflow-hidden bg-loom-ink pt-24 text-raw-cotton lg:pt-32">
      <div className="container-x">
        <div className="grid gap-12 border-b border-raw-cotton/15 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo className="mb-8" />
            <p className="font-display text-[1.9rem] leading-[1.1] tracking-[-0.02em]">
              {brand.positioning}
            </p>
            <p className="mt-4 max-w-sm text-[0.95rem] text-muted-dark">{footer.blurb}</p>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-raw-cotton/30 px-5 py-3 label-mono transition-colors duration-500 hover:border-thread-gold hover:text-thread-gold"
            >
              <svg width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden="true" className="transition-transform duration-500 ease-loom group-hover:-translate-y-1">
                <path d="M5 14V2M1 6l4-4 4 4" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              {footer.backToTop}
            </button>
          </div>

          <div className="lg:col-span-2">
            <Column title={footer.columns.collection}>
              {products.map((p) => (
                <li key={p.id}>
                  <FooterLink href="#collection">{p.title}</FooterLink>
                </li>
              ))}
            </Column>
          </div>

          <div className="lg:col-span-2">
            <Column title={footer.columns.services}>
              {services.map((s) => (
                <li key={s.id}>
                  <FooterLink href={`#service-${s.id}`}>{s.title}</FooterLink>
                </li>
              ))}
            </Column>
          </div>

          <div className="lg:col-span-2">
            <Column title={footer.columns.company}>
              {footer.company.map((l) => (
                <li key={l.href}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </Column>
          </div>

          <div className="lg:col-span-2">
            <Column title={footer.columns.contact}>
              <li>
                <address className="not-italic text-muted-dark">
                  {contactDetails.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              <li>
                <a className="thread-link" href={contactDetails.phoneHref}>
                  {contactDetails.phone}
                </a>
              </li>
              <li>
                <a className="thread-link break-all" href={`mailto:${contactDetails.email}`}>
                  {contactDetails.email}
                </a>
              </li>
              <li>
                <a className="thread-link text-thread-gold" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
                  {contactDetails.whatsappLabel}
                </a>
              </li>
            </Column>
          </div>
        </div>

      </div>

      {/* Giant wordmark, fitted to the container width */}
      <div className="container-x" aria-hidden="true">
        <div className="relative pt-10 lg:pt-14">
          <p
            ref={wordmark}
            className="w-max whitespace-nowrap font-display font-semibold uppercase leading-[0.8] tracking-[0.005em] text-raw-cotton"
          >
            {letters.map((l, i) => (
              <span key={i} className={`inline-block overflow-hidden align-bottom ${l.ch === ' ' ? 'w-[0.22em]' : ''}`}>
                <span className={`fw-letter inline-block ${l.em ? 'text-thread-gold' : ''}`}>{l.ch}</span>
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="container-x">
        <div className="mt-8 flex flex-col gap-2 border-t border-raw-cotton/15 py-6 label-mono text-muted-dark sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {footer.copyright}
          </p>
          <p>{brand.tagline}</p>
          <p>
            {footer.credit} · Est. {brand.founded}
          </p>
        </div>
      </div>
    </footer>
  )
}
