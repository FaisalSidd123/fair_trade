import Marquee from '../components/Marquee'
import SectionLabel from '../components/SectionLabel'
import { clients } from '../data/content'

function Mark({ type, color }) {
  const shapes = {
    circle: <circle cx="14" cy="14" r="11" fill={color} />,
    square: <rect x="4" y="4" width="20" height="20" fill={color} />,
    arch: <path d="M4 25V14a10 10 0 0 1 20 0v11z" fill={color} />,
    stripes: <path d="M4 6h20M4 11h20M4 16h20M4 21h20" stroke={color} strokeWidth="2.4" />,
    diamond: <path d="M14 3l11 11-11 11L3 14z" fill={color} />,
    ring: <circle cx="14" cy="14" r="9.5" fill="none" stroke={color} strokeWidth="3" />,
  }
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      {shapes[type]}
    </svg>
  )
}

/**
 * TODO: Placeholder logo boxes. To use real logos, replace the <Mark/> + name
 * with <img src="/logos/brand.svg" alt="Brand name" className="h-8 w-auto" />.
 */
function Logo({ logo }) {
  return (
    <div className="mx-2 flex h-24 w-52 shrink-0 items-center justify-center gap-3 border border-loom-ink/10 bg-raw-cotton text-loom-ink grayscale opacity-75 transition-[filter,opacity] duration-700 ease-loom hover:opacity-100 hover:grayscale-0 sm:mx-3 sm:w-60">
      <Mark type={logo.mark} color={logo.color} />
      <span className="font-display text-[1.35rem] tracking-[-0.02em]">{logo.name}</span>
    </div>
  )
}

export default function Clients() {
  const half = Math.ceil(clients.logos.length / 2)
  const rowA = clients.logos.slice(0, half)
  const rowB = clients.logos.slice(half)

  return (
    <section id="clients" className="border-t border-loom-ink/10 bg-raw-cotton py-24 lg:py-32" aria-labelledby="clients-title">
      <div className="container-x flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionLabel index="10" title={clients.label} />
        <h2 id="clients-title" className="max-w-md text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.15] sm:text-right">
          {clients.heading}
        </h2>
      </div>

      <div className="mt-14 space-y-4 lg:mt-20">
        <Marquee duration={45} velocity={false} label="Client logos">
          {[...rowA, ...rowA].map((l, i) => (
            <Logo key={`a${i}`} logo={l} />
          ))}
        </Marquee>
        <Marquee duration={50} reverse velocity={false}>
          {[...rowB, ...rowB].map((l, i) => (
            <Logo key={`b${i}`} logo={l} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
