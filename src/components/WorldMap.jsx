import { useLayoutEffect, useMemo, useRef } from 'react'
import { gsap, EASE } from '../lib/gsap'
import { prefersReducedMotion } from '../hooks/useReducedMotion'
import { LAND, MAP_H, MAP_W, project } from '../data/worldShapes'

const STEP = 2.4 // degrees between dots

function inside([x, y], poly) {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

/** All land dots as one SVG path ("M x y h0" + round caps = a dot). */
function buildDots() {
  let d = ''
  for (let lat = 82; lat > -56; lat -= STEP) {
    for (let lon = -178; lon < 180; lon += STEP) {
      if (LAND.some((poly) => inside([lon, lat], poly))) {
        const [x, y] = project(lon, lat)
        d += `M${x.toFixed(1)} ${y.toFixed(1)}h0`
      }
    }
  }
  return d
}

function arc(from, to) {
  const [x1, y1] = project(from.lon, from.lat)
  const [x2, y2] = project(to.lon, to.lat)
  const dist = Math.hypot(x2 - x1, y2 - y1)
  const cx = (x1 + x2) / 2
  const cy = Math.min(y1, y2) - Math.max(8, dist * 0.32)
  return { d: `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, end: [x2, y2] }
}

/**
 * Dotted world map with Karachi pulsing in Madder Red and arcs
 * drawing out to each market when the map scrolls into view.
 */
export default function WorldMap({ origin, markets }) {
  const ref = useRef(null)
  const dots = useMemo(() => buildDots(), [])
  const arcs = useMemo(() => markets.map((m) => arc(origin, m)), [origin, markets])
  const [ox, oy] = project(origin.lon, origin.lat)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.set('.map-arc', { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 72%', once: true } })
        .from('.map-dots', { opacity: 0, duration: 1.2, ease: 'power2.out' })
        .from('.map-origin', { scale: 0, transformOrigin: 'center', duration: 0.8, ease: EASE }, 0.3)
        .to('.map-arc', { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.18 }, 0.6)
        .from('.map-target', { scale: 0, transformOrigin: 'center', duration: 0.6, ease: EASE, stagger: 0.18 }, 1.7)
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label={`Map showing shipping routes from ${origin.name} to ${markets.map((m) => m.name).join(', ')}`}
    >
      <path className="map-dots" d={dots} stroke="rgb(243 238 230 / 0.26)" strokeWidth="1.05" strokeLinecap="round" />

      {arcs.map((a, i) => (
        <path key={i} className="map-arc" d={a.d} pathLength="1" fill="none" stroke="var(--thread-gold)" strokeWidth="0.55" strokeLinecap="round" />
      ))}

      {arcs.map((a, i) => (
        <g key={i} className="map-target">
          <circle cx={a.end[0]} cy={a.end[1]} r="1.5" fill="var(--loom-ink)" stroke="var(--thread-gold)" strokeWidth="0.6" />
        </g>
      ))}

      <g className="map-origin">
        <circle className="pulse-ring" cx={ox} cy={oy} r="1.8" fill="none" stroke="var(--madder)" strokeWidth="0.6" />
        <circle cx={ox} cy={oy} r="2" fill="var(--madder)" />
      </g>
    </svg>
  )
}
