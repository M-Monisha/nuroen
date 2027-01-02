'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  Cpu,
  Layers,
  Mic,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

interface ProductNode {
  id: string
  icon: LucideIcon
  name: string
  status: string
  href: string
  path: string
  start: [number, number]
  c1: [number, number]
  c2: [number, number]
  end: [number, number]
  drawRange: [number, number]
}

const HUB_X = 430
const HUB_Y = 180
const OUT_X = 768

const PRODUCTS: ProductNode[] = [
  {
    id: 'agent-os',
    icon: Layers,
    name: 'Nuroen Agent OS',
    status: 'Available',
    href: '/platform/agent-os',
    path: `M 0 36 C 170 36, 175 ${HUB_Y}, ${HUB_X} ${HUB_Y}`,
    start: [0, 36],
    c1: [170, 36],
    c2: [175, HUB_Y],
    end: [HUB_X, HUB_Y],
    drawRange: [0.02, 0.28],
  },
  {
    id: 'ops-workbench',
    icon: Wrench,
    name: 'Operations Workbench',
    status: 'Early Access',
    href: '/platform/ops-workbench',
    path: `M 0 132 C 150 132, 185 ${HUB_Y}, ${HUB_X} ${HUB_Y}`,
    start: [0, 132],
    c1: [150, 132],
    c2: [185, HUB_Y],
    end: [HUB_X, HUB_Y],
    drawRange: [0.14, 0.40],
  },
  {
    id: 'icarus',
    icon: Cpu,
    name: 'ICARUS',
    status: 'Core model layer',
    href: '/platform/icarus',
    path: `M 0 228 C 150 228, 185 ${HUB_Y}, ${HUB_X} ${HUB_Y}`,
    start: [0, 228],
    c1: [150, 228],
    c2: [185, HUB_Y],
    end: [HUB_X, HUB_Y],
    drawRange: [0.26, 0.52],
  },
  {
    id: 'icarus-voice',
    icon: Mic,
    name: 'Icarus Voice',
    status: 'New',
    href: '/platform/icarus-voice',
    path: `M 0 324 C 170 324, 175 ${HUB_Y}, ${HUB_X} ${HUB_Y}`,
    start: [0, 324],
    c1: [170, 324],
    c2: [175, HUB_Y],
    end: [HUB_X, HUB_Y],
    drawRange: [0.38, 0.64],
  },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

function cubicPoint(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const u = 1 - t
  const tt = t * t
  const uu = u * u
  return [
    uu * u * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + tt * t * p3[0],
    uu * u * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + tt * t * p3[1],
  ]
}

export default function CoreProductsNetwork() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stickyRef = useRef<HTMLDivElement | null>(null)
  const pathRefs = useRef<(SVGPathElement | null)[]>([])
  const pulseRefs = useRef<(SVGCircleElement | null)[]>([])
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const ringRef = useRef<SVGCircleElement | null>(null)
  const hubDotRef = useRef<SVGCircleElement | null>(null)
  const hubTopTextRef = useRef<SVGTextElement | null>(null)
  const hubBotTextRef = useRef<SVGTextElement | null>(null)
  const outLineRef = useRef<SVGLineElement | null>(null)
  const outDotRef = useRef<SVGCircleElement | null>(null)
  const outTopTextRef = useRef<SVGTextElement | null>(null)
  const outBotTextRef = useRef<SVGTextElement | null>(null)
  const progressFillRef = useRef<HTMLElement | null>(null)

  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    if (!section || !sticky) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const applyProgress = (p: number) => {
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`
      }

      // 1. Progressive drawing of the four curved input paths converging at (HUB_X, HUB_Y)
      PRODUCTS.forEach((prod, i) => {
        const [from, to] = prod.drawRange
        const drawP = clamp((p - from) / (to - from))

        const pathEl = pathRefs.current[i]
        if (pathEl) {
          pathEl.style.strokeDashoffset = (1 - drawP).toFixed(4)
        }

        const pulseEl = pulseRefs.current[i]
        if (pulseEl) {
          const pulseT = clamp((p - (from + 0.04)) / 0.42)
          const visible = pulseT > 0.01 && pulseT < 0.99 && drawP > 0.08
          if (visible) {
            const [x, y] = cubicPoint(prod.start, prod.c1, prod.c2, prod.end, pulseT)
            pulseEl.setAttribute('cx', x.toFixed(2))
            pulseEl.setAttribute('cy', y.toFixed(2))
            pulseEl.style.opacity = `${Math.sin(pulseT * Math.PI).toFixed(3)}`
          } else {
            pulseEl.style.opacity = '0'
          }
        }

        const itemEl = itemRefs.current[i]
        if (itemEl) {
          itemEl.classList.toggle('is-reached', drawP > 0.05)
          itemEl.classList.toggle('is-complete', drawP >= 0.98)
        }
      })

      // 2. Central circle ("One foundation" / "Governance · control · audit")
      const ringP = clamp((p - 0.44) / 0.24)
      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = (1 - ringP).toFixed(4)
      }
      const hubTextP = clamp((p - 0.54) / 0.16)
      if (hubTopTextRef.current) hubTopTextRef.current.style.opacity = hubTextP.toFixed(3)
      if (hubBotTextRef.current) hubBotTextRef.current.style.opacity = hubTextP.toFixed(3)
      if (hubDotRef.current) {
        const s = 0.45 + clamp((p - 0.36) / 0.22) * 0.55
        hubDotRef.current.style.transform = `scale(${s.toFixed(3)})`
        hubDotRef.current.style.opacity = (0.35 + clamp((p - 0.3) / 0.2) * 0.65).toFixed(3)
      }

      // 3. Output line extending right to "Execution" / "Observable · recorded"
      const outP = clamp((p - 0.64) / 0.24)
      if (outLineRef.current) {
        outLineRef.current.style.strokeDashoffset = (1 - outP).toFixed(4)
      }
      const outEndP = clamp((p - 0.8) / 0.12)
      if (outDotRef.current) {
        outDotRef.current.style.opacity = outEndP.toFixed(3)
        outDotRef.current.style.transform = `scale(${(0.4 + outEndP * 0.6).toFixed(3)})`
      }
      if (outTopTextRef.current) outTopTextRef.current.style.opacity = outEndP.toFixed(3)
      if (outBotTextRef.current) outBotTextRef.current.style.opacity = outEndP.toFixed(3)
    }

    const applyStatic = () => {
      applyProgress(1)
      pulseRefs.current.forEach(p => {
        if (p) p.style.opacity = '0'
      })
    }

    if (prefersReduced) {
      applyStatic()
      return
    }

    let raf: number | null = null
    let targetP = 0
    let currentP = 0
    let initialized = false

    const EPS = 2
    const MAX_STEP_RATIO = 0.055
    const LERP_FACTOR = 0.14
    const EXIT_TOP_THRESHOLD = 0.04
    const EXIT_BOTTOM_THRESHOLD = 0.96

    const getMetrics = () => {
      const nav = document.querySelector<HTMLElement>('.nv')
      const navH = nav ? nav.getBoundingClientRect().height : 64
      const rect = section.getBoundingClientRect()

      if (window.innerWidth < 960) {
        sticky.style.top = ''
        sticky.style.height = ''
        const vh = window.innerHeight || 800
        const span = Math.max(1, rect.height + vh * 0.45)
        const rawP = clamp((vh * 0.85 - rect.top) / span)
        return { scrollY: window.scrollY, pinTop: 0, pinBottom: 0, travel: span, rawP, mobile: true }
      }

      sticky.style.top = `${navH}px`
      sticky.style.height = `calc(100vh - ${navH}px)`

      const scrollY = window.scrollY
      const pinTop = scrollY + rect.top - navH
      const travel = Math.max(1, section.offsetHeight - sticky.offsetHeight)
      const pinBottom = pinTop + travel
      const rawP = clamp((navH - rect.top) / travel)

      return { scrollY, pinTop, pinBottom, travel, rawP, mobile: false }
    }

    const tick = () => {
      const m = getMetrics()
      targetP = m.rawP
      if (!initialized) {
        currentP = targetP
        initialized = true
      } else {
        const diff = targetP - currentP
        const factor = m.mobile ? 0.18 : LERP_FACTOR
        if (Math.abs(diff) < 0.0005) {
          currentP = targetP
        } else {
          currentP += diff * factor
        }
      }

      applyProgress(currentP)

      if (Math.abs(targetP - currentP) >= 0.0005) {
        raf = window.requestAnimationFrame(tick)
      } else {
        raf = null
      }
    }

    const scheduleTick = () => {
      if (raf === null) raf = window.requestAnimationFrame(tick)
    }

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 960) return
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return

      const m = getMetrics()

      const rawDelta =
        e.deltaMode === 1
          ? e.deltaY * 16
          : e.deltaMode === 2
            ? e.deltaY * (window.innerHeight || 800)
            : e.deltaY

      if (Math.abs(rawDelta) < 0.01) return

      const { scrollY, pinTop, pinBottom, travel } = m
      const maxStepPx = Math.max(36, travel * MAX_STEP_RATIO)
      const stepPx = Math.sign(rawDelta) * Math.min(Math.abs(rawDelta), maxStepPx)

      const jumpTo = (top: number) => {
        window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
        scheduleTick()
      }

      if (scrollY < pinTop - EPS) {
        if (rawDelta > 0 && scrollY + rawDelta >= pinTop - EPS) {
          e.preventDefault()
          jumpTo(pinTop)
        }
        return
      }

      if (scrollY > pinBottom + EPS) {
        if (rawDelta < 0 && scrollY + rawDelta <= pinBottom + EPS) {
          e.preventDefault()
          jumpTo(pinBottom)
        }
        return
      }

      if (rawDelta > 0) {
        if (scrollY < pinBottom - EPS) {
          e.preventDefault()
          jumpTo(Math.min(pinBottom, scrollY + stepPx))
          return
        }
        if (initialized && currentP < EXIT_BOTTOM_THRESHOLD) {
          e.preventDefault()
          scheduleTick()
        }
        return
      }

      if (rawDelta < 0) {
        if (scrollY > pinTop + EPS) {
          e.preventDefault()
          jumpTo(Math.max(pinTop, scrollY + stepPx))
          return
        }
        if (initialized && currentP > EXIT_TOP_THRESHOLD) {
          e.preventDefault()
          scheduleTick()
        }
      }
    }

    tick()
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', scheduleTick, { passive: true })
    window.addEventListener('resize', scheduleTick, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', scheduleTick)
      window.removeEventListener('resize', scheduleTick)
      if (raf !== null) window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`pnet-track${hoveredId ? ' has-hover' : ''}`}
      id="products"
      aria-labelledby="pnet-heading"
    >
      <div ref={stickyRef} className="pnet-sticky">
        <div className="wrap pnet-inner">
          <div className="ov-head pnet-head">
            <h2 id="pnet-heading">Core technology, one foundation</h2>
            <p className="lead">
              Four integrated products turning enterprise AI requirements into governed, observable
              execution.
            </p>
          </div>

          <div className="pnet-stage">
            {/* Left: Four compact unboxed products (Icon + Name + Status) */}
            <div className="pnet-list">
              {PRODUCTS.map((prod, idx) => {
                const Icon = prod.icon
                const isHovered = hoveredId === prod.id
                return (
                  <Link
                    key={prod.id}
                    href={prod.href}
                    ref={el => {
                      itemRefs.current[idx] = el
                    }}
                    className={`pnet-item${isHovered ? ' is-hovered' : ''}`}
                    onMouseEnter={() => setHoveredId(prod.id)}
                    onMouseLeave={() => setHoveredId(curr => (curr === prod.id ? null : curr))}
                    onFocus={() => setHoveredId(prod.id)}
                    onBlur={() => setHoveredId(curr => (curr === prod.id ? null : curr))}
                  >
                    <span className="pnet-icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={1.6} />
                    </span>
                    <span className="pnet-label">
                      <strong>{prod.name}</strong>
                      <small>{prod.status}</small>
                    </span>
                  </Link>
                )
              })}
            </div>

            {/* Right: Converging curves -> Circle hub ("One foundation") -> Output ("Execution") */}
            <div className="pnet-diagram" aria-hidden="true">
              <svg
                className="pnet-svg"
                viewBox="0 0 790 360"
                fill="none"
              >
                {/* Four curved input paths */}
                {PRODUCTS.map((prod, idx) => {
                  const isHovered = hoveredId === prod.id
                  return (
                    <g
                      key={prod.id}
                      className={`pnet-wire${isHovered ? ' is-hovered' : ''}`}
                    >
                      <path d={prod.path} className="pnet-path-guide" />
                      <path
                        ref={el => {
                          pathRefs.current[idx] = el
                        }}
                        d={prod.path}
                        pathLength={1}
                        strokeDasharray={1}
                        strokeDashoffset={1}
                        className="pnet-path-draw"
                      />
                      <circle
                        ref={el => {
                          pulseRefs.current[idx] = el
                        }}
                        cx={prod.start[0]}
                        cy={prod.start[1]}
                        r="3.5"
                        className="pnet-pulse"
                      />
                    </g>
                  )
                })}

                {/* Central circle hub */}
                <circle
                  cx={HUB_X}
                  cy={HUB_Y}
                  r="86"
                  className="pnet-hub-ring-guide"
                />
                <circle
                  ref={ringRef}
                  cx={HUB_X}
                  cy={HUB_Y}
                  r="86"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1}
                  className="pnet-hub-ring"
                />
                <text
                  ref={hubTopTextRef}
                  x={HUB_X}
                  y="74"
                  textAnchor="middle"
                  className="pnet-svg-muted"
                >
                  One foundation
                </text>
                <text
                  ref={hubBotTextRef}
                  x={HUB_X}
                  y="292"
                  textAnchor="middle"
                  className="pnet-svg-muted"
                >
                  Governance · control · audit
                </text>

                {/* Straight output line */}
                <line
                  x1={HUB_X}
                  y1={HUB_Y}
                  x2={OUT_X}
                  y2={HUB_Y}
                  className="pnet-out-guide"
                />
                <line
                  ref={outLineRef}
                  x1={HUB_X}
                  y1={HUB_Y}
                  x2={OUT_X}
                  y2={HUB_Y}
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1}
                  className="pnet-out-line"
                />

                {/* Solid black convergence center dot */}
                <circle
                  ref={hubDotRef}
                  cx={HUB_X}
                  cy={HUB_Y}
                  r="13"
                  className="pnet-hub-dot"
                />

                {/* Output endpoint dot & labels */}
                <circle
                  ref={outDotRef}
                  cx={OUT_X}
                  cy={HUB_Y}
                  r="5.5"
                  className="pnet-out-dot"
                />
                <text
                  ref={outTopTextRef}
                  x={OUT_X}
                  y="148"
                  textAnchor="end"
                  className="pnet-svg-strong"
                >
                  Execution
                </text>
                <text
                  ref={outBotTextRef}
                  x={OUT_X}
                  y="214"
                  textAnchor="end"
                  className="pnet-svg-muted"
                >
                  Observable · recorded
                </text>
              </svg>
            </div>
          </div>

          <div className="pnet-progress" aria-hidden="true">
            <i ref={progressFillRef} />
          </div>
        </div>
      </div>
    </section>
  )
}
