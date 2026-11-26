import RevealImage from './RevealImage'
import { Arrow } from './Button'
import { useScrollTo } from '../hooks/useLenis'

/**
 * A product category styled like a fabric sample label.
 * Clicking it pre-selects the category in the quote form and scrolls there.
 */
export default function SwatchCard({ product, index, ctaLabel }) {
  const scrollTo = useScrollTo()

  const onClick = (e) => {
    e.preventDefault()
    window.dispatchEvent(new CustomEvent('ft:select-category', { detail: product.id }))
    scrollTo('#contact')
  }

  return (
    <a
      href="#contact"
      onClick={onClick}
      data-cursor="view"
      className="swatch-card group relative flex h-full w-[80vw] flex-col shrink-0 snap-start bg-raw-cotton p-3 pb-6 sm:w-[46vw] md:w-[40vw] lg:w-[clamp(320px,26vw,420px)]"
    >
      {/* stitch border */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-dashed border-loom-ink/25" />

      <div className="relative">
        <RevealImage
          image={product.image}
          sizes="(min-width: 1024px) 420px, 80vw"
          className="h-[44vh] max-h-[420px] min-h-[260px] lg:h-[40vh]"
          hoverClassName="transition-transform duration-[1400ms] ease-loom group-hover:scale-[1.06]"
        />
        {/* hanging fabric label tag */}
        <span className="absolute right-3 top-3 flex items-center gap-2 bg-raw-cotton px-2.5 py-1.5 label-mono text-[11px] text-loom-ink">
          <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full border border-loom-ink/60" />
          No. {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pt-5">
        <p className="label-mono text-[11px] text-muted">{product.tag}</p>
        <h3 className="mt-2 text-[2rem] leading-none lg:text-[2.35rem]">{product.title}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{product.description}</p>

        <dl className="mt-5 space-y-2 border-t border-dashed border-loom-ink/25 pt-4">
          {product.specs.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 label-mono text-[11px]">
              <dt className="text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-madder">
          <span className="thread-link">{ctaLabel}</span>
          <Arrow className="transition-transform duration-500 ease-loom group-hover:translate-x-1.5" />
        </span>
      </div>
    </a>
  )
}
