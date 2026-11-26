import SectionLabel from '../components/SectionLabel'
import SplitText from '../components/SplitText'
import WorldMap from '../components/WorldMap'
import { reach } from '../data/content'

export default function Reach() {
  return (
    <section id="reach" className="on-dark overflow-hidden bg-loom-ink py-28 text-raw-cotton lg:py-40" aria-labelledby="reach-title">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <WorldMap origin={reach.origin} markets={reach.markets} />
        </div>

        <div className="lg:col-span-4">
          <SectionLabel index="08" title={reach.label} tone="dark" />
          <SplitText id="reach-title" text={reach.heading} className="type-title mt-8" />
          <p className="mt-6 max-w-md text-muted-dark">{reach.body}</p>

          <div className="mt-10">
            <p className="flex items-center gap-3 label-mono text-raw-cotton">
              <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 rounded-full bg-madder" />
              </span>
              Origin — {reach.origin.name}, Pakistan
            </p>
            <ol className="mt-5 border-t border-raw-cotton/15">
              {reach.markets.map((m, i) => (
                <li key={m.name} className="flex items-center justify-between border-b border-raw-cotton/15 py-3.5 label-mono">
                  <span className="text-muted-dark">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-raw-cotton">{m.name}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
