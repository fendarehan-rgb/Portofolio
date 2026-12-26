import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ensureGsapRegistered, gsap } from '../animations/gsapConfig'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './heroBackground.css'

/*
 * Night mountain scene built from static SVG silhouettes, so scrolling only
 * animates compositor-friendly transforms. All geometry is computed once.
 */

/** Deterministic pseudo-random value in [0, 1) — same landscape on every load. */
const noise = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

/** Turns a handful of peaks into a slightly broken, natural-looking ridge. */
function ridge(points: Array<[number, number]>, roughness: number, seed: number) {
  let d = `M0 600 L${points[0][0]} ${points[0][1]}`
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]
    for (let s = 1; s <= 6; s++) {
      const t = s / 6
      const jitter = s === 6 ? 0 : (noise(seed + i * 10 + s) - 0.5) * roughness
      d += ` L${(x0 + (x1 - x0) * t).toFixed(1)} ${(y0 + (y1 - y0) * t + jitter).toFixed(1)}`
    }
  }
  return `${d} L1440 600 Z`
}

/** One pine silhouette: stacked, narrowing boughs. */
function pine(x: number, base: number, height: number, seed: number) {
  const tiers = 8
  const half = height * 0.19
  const left: string[] = []
  const right: string[] = []
  for (let i = 1; i <= tiers; i++) {
    const y = base - height + (height * 0.92 * i) / tiers
    const w = half * (i / tiers) * (0.85 + noise(seed + i) * 0.3)
    left.unshift(`L${(x - w * 0.42).toFixed(1)} ${(y - height * 0.035).toFixed(1)}`, `L${(x - w).toFixed(1)} ${y.toFixed(1)}`)
    right.push(`L${(x + w).toFixed(1)} ${y.toFixed(1)}`, `L${(x + w * 0.42).toFixed(1)} ${(y - height * 0.035).toFixed(1)}`)
  }
  return `M${x} ${base - height} ${right.join(' ')} L${x + 2} ${base} L${x - 2} ${base} ${left.join(' ')} Z`
}

/** A grove that is tallest at the screen edge and thins out toward the middle. */
function grove(count: number, seed: number, tallest: number, base = (_t: number) => 322) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1)
    const x = Math.round(t * 440 + (noise(seed + i * 3) - 0.5) * 22)
    const height = tallest * (1 - t * 0.68) * (0.72 + noise(seed + i * 7) * 0.4)
    return pine(x, Math.round(base(t)), Math.round(height), seed + i * 11)
  }).join(' ')
}

const FAR_RIDGE = ridge(
  [[0, 330], [170, 236], [320, 318], [520, 190], [700, 322], [860, 262], [1060, 158], [1250, 300], [1440, 224]],
  16,
  3,
)
const NEAR_RIDGE = ridge(
  [[0, 372], [230, 318], [430, 440], [640, 402], [820, 444], [1010, 388], [1180, 330], [1440, 408]],
  20,
  29,
)
// Back trees stand on a hillside: the quadratic curve below equals their base line.
const BACK_TREES = `${grove(30, 41, 190, (t) => 303 + 60 * t * t)} M0 300 Q220 300 440 360 Q560 394 620 700 V900 H0 Z`
const FRONT_TREES = grove(14, 97, 290)

// Distant village windows, kept near the centre so they survive mobile cropping.
const LIGHTS: Array<[number, number, number]> = [
  [566, 447, 1.6], [590, 452, 1.1], [612, 446, 1.3], [782, 462, 1.4], [801, 468, 1.9],
  [826, 463, 1.1], [849, 470, 1.5], [874, 458, 1.2], [908, 446, 1.1],
]

// Sparse static stars: mostly faint, a few brighter, thinning out toward the horizon.
const STARS = Array.from({ length: 110 }, (_, i) => {
  const rare = noise(i + 900) > 0.93
  return {
    x: Math.round(noise(i + 100) * 1440),
    y: Math.round(noise(i + 300) ** 1.5 * 420),
    r: rare ? 1.4 : 0.45 + noise(i + 500) * 0.6,
    o: rare ? 0.85 : 0.2 + noise(i + 700) * 0.45,
  }
})

/**
 * `depth`: share of hero height a layer lags behind the page (larger reads as farther).
 * `zoom`: scale gained while scrolling. `sway`: px of pointer-driven shift.
 */
const LAYERS = {
  sky: { depth: 0.42, zoom: 1, sway: 4 },
  far: { depth: 0.28, zoom: 1.02, sway: 10 },
  near: { depth: 0.16, zoom: 1.07, sway: 22 },
  trees: { depth: 0.05, zoom: 1.14, sway: 36 },
  front: { depth: -0.08, zoom: 1.24, sway: 56 },
}

export function HeroBackground() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      const root = rootRef.current
      if (reducedMotion || !root) return
      ensureGsapRegistered()

      gsap.matchMedia().add(
        { mobile: '(max-width: 767px)', desktop: '(min-width: 768px)' },
        (context) => {
          const intensity = context.conditions?.mobile ? 0.5 : 1
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          for (const [name, { depth, zoom }] of Object.entries(LAYERS)) {
            timeline.to(
              root.querySelector(`[data-layer="${name}"]`),
              {
                y: () => root.offsetHeight * depth * intensity,
                scale: 1 + (zoom - 1) * intensity,
                transformOrigin: '50% 100%',
                ease: 'none',
              },
              0,
            )
          }
        },
      )

      // Mouse only: nearer layers shift more, which is what sells the depth at rest.
      gsap.matchMedia().add('(hover: hover) and (pointer: fine)', () => {
        const movers = Object.entries(LAYERS).map(([name, { sway }]) => ({
          sway,
          to: gsap.quickTo(root.querySelector(`[data-layer="${name}"]`), 'x', {
            duration: 1.1,
            ease: 'power3.out',
          }),
        }))
        const onMove = (e: PointerEvent) => {
          if (window.scrollY > root.offsetHeight) return
          const offset = (e.clientX / window.innerWidth - 0.5) * 2
          for (const { sway, to } of movers) to(-offset * sway)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        return () => window.removeEventListener('pointermove', onMove)
      })
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  )

  return (
    <div ref={rootRef} aria-hidden="true" className="night">
      <div className="night-layer night-sky" data-layer="sky">
        <svg className="night-stars" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMin slice" fill="#e6e1d3">
          {STARS.map((star, i) => (
            <circle key={i} cx={star.x} cy={star.y} r={star.r} opacity={star.o} />
          ))}
        </svg>
        <span className="night-moon" />
      </div>

      <div className="night-layer" data-layer="far">
        <svg className="night-range" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice">
          {/* Haze thickens toward the base: distance cue without any glow. */}
          <linearGradient id="night-haze-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#151c26" />
            <stop offset="1" stopColor="#263242" />
          </linearGradient>
          <path d={FAR_RIDGE} fill="url(#night-haze-far)" />
        </svg>
      </div>

      <div className="night-layer" data-layer="near">
        <svg className="night-range" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice">
          <linearGradient id="night-haze-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0e1217" />
            <stop offset="1" stopColor="#18202a" />
          </linearGradient>
          <path d={NEAR_RIDGE} fill="url(#night-haze-near)" />
          <g fill="#e2a55c">
            {LIGHTS.map(([x, y, r]) => (
              <circle key={x} cx={x} cy={y} r={r} />
            ))}
          </g>
        </svg>
      </div>

      <div className="night-layer" data-layer="trees">
        <svg className="night-grove night-grove--left" viewBox="0 0 480 320" preserveAspectRatio="xMinYMax meet">
          <path d={BACK_TREES} fill="#0b0e10" />
        </svg>
        <svg className="night-grove night-grove--right" viewBox="0 0 480 320" preserveAspectRatio="xMinYMax meet">
          <path d={BACK_TREES} fill="#0b0e10" />
        </svg>
      </div>

      <div className="night-layer night-front" data-layer="front">
        <svg className="night-ground" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0 34 C180 22 330 66 560 70 S930 56 1110 66 S1330 34 1440 40 V100 H0 Z" fill="var(--bg)" />
        </svg>
        <svg className="night-grove night-grove--front night-grove--left" viewBox="0 0 480 320" preserveAspectRatio="xMinYMax meet">
          <path d={FRONT_TREES} fill="var(--bg)" />
        </svg>
        <svg className="night-grove night-grove--front night-grove--right" viewBox="0 0 480 320" preserveAspectRatio="xMinYMax meet">
          <path d={FRONT_TREES} fill="var(--bg)" />
        </svg>
      </div>

      <div className="night-fade" />
    </div>
  )
}
