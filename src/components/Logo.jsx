/**
 * Fair Trade logo: two interlocked rings (buyer + maker, woven over/under like
 * a thread) next to an uppercase wordmark. Colours follow `currentColor`; the
 * gap behind the "over" crossing uses --logo-contrast, which .on-dark flips.
 * TODO: swap for the final brand logo when available.
 */
export function LogoMark({ className = '' }) {
  return (
    <svg viewBox="2 6.4 32 23.2" fill="none" aria-hidden="true" className={`logo-mark ${className}`}>
      <circle cx="13.5" cy="18" r="9" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="22.5" cy="18" r="9" stroke="var(--madder)" strokeWidth="2.6" />
      {/* top crossing: the left ring passes over the right one */}
      <path d="M15.06 9.14A9 9 0 0 1 20.39 12.21" stroke="var(--logo-contrast)" strokeWidth="5.4" />
      <path d="M14.28 9.03A9 9 0 0 1 20.87 12.84" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="18" cy="18" r="1.6" fill="var(--thread-gold)" />
    </svg>
  )
}

export default function Logo({ tagline = 'Textile Sourcing · Karachi', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-[38px] w-auto shrink-0" />
      <span className="flex flex-col">
        <span className="font-display whitespace-nowrap text-[1.22rem] font-semibold uppercase leading-none tracking-[0.06em] [word-spacing:0.02em]">
          Fair Trade
        </span>
        {tagline && (
          <span className="mt-[5px] whitespace-nowrap label-mono text-[8.5px] tracking-[0.16em] opacity-65">{tagline}</span>
        )}
      </span>
    </span>
  )
}
