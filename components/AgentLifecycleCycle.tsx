'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Database,
  Server,
  Share2,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

interface StageItem {
  id: string
  num: string
  title: string
  icon: LucideIcon
  side: 'left' | 'right'
  row: 'top' | 'bottom'
  bullets: string[]
  // Node center on circumference of r=130 around (230, 200)
  node: [number, number]
  // Elbow connector path from node outward to edge of SVG
  connector: string
  // Scroll progress threshold when this node activates
  threshold: number
}

const CX = 230
const CY = 200
const R = 130
const D = Math.round(R * Math.SQRT1_2) // 92

const STAGES: StageItem[] = [
  {
    id: 'build',
    num: '01',
    title: 'Build',
    icon: Database,
    side: 'left',
    row: 'top',
    bullets: [
      'Define an agent’s responsibility, instructions, knowledge, skills and permitted tools.',
      'Use visual workflows to turn a business requirement into an executable design.',
    ],
    node: [CX - D, CY - D], // (138, 108)
    connector: `M ${CX - D} ${CY - D} L 96 66 L 12 66`,
    threshold: 0.04,
  },
  {
    id: 'orchestrate',
    num: '02',
    title: 'Orchestrate',
    icon: Share2,
    side: 'right',
    row: 'top',
    bullets: [
      'Coordinate specialist agents, business rules and human reviewers around a common objective, rather than creating isolated assistants.',
    ],
    node: [CX + D, CY - D], // (322, 108)
    connector: `M ${CX + D} ${CY - D} L 364 66 L 448 66`,
    threshold: 0.28,
  },
  {
    id: 'govern',
    num: '03',
    title: 'Govern',
    icon: ShieldCheck,
    side: 'right',
    row: 'bottom',
    bullets: [
      'Configure scope, confidence handling, policy, approval and execution budgets.',
      'Keep decision authority aligned with enterprise requirements.',
    ],
    node: [CX + D, CY + D], // (322, 292)
    connector: `M ${CX + D} ${CY + D} L 364 334 L 448 334`,
    threshold: 0.52,
  },
  {
    id: 'operate',
    num: '04',
    title: 'Operate',
    icon: Server,
    side: 'left',
    row: 'bottom',
    bullets: [
      'Inspect runs, investigate failures and review execution evidence as agents progress from testing to deployment.',
    ],
    node: [CX - D, CY + D], // (138, 292)
    connector: `M ${CX - D} ${CY + D} L 96 334 L 12 334`,
    threshold: 0.76,
  },
]

// Clockwise circle starting at upper-left node (01) so drawing progresses 01 -> 02 -> 03 -> 04 -> 01
const CIRCLE_PATH = `M ${CX - D} ${CY - D} A ${R} ${R} 0 0 1 ${CX + D} ${CY - D} A ${R} ${R} 0 0 1 ${CX + D} ${CY + D} A ${R} ${R} 0 0 1 ${CX - D} ${CY + D} A ${R} ${R} 0 0 1 ${CX - D} ${CY - D}`

// Four clockwise chevron arrows centered at 12, 3, 6, 9 o'clock
const ARROWS = [
  { d: `M ${CX - 6} ${CY - R - 7} L ${CX + 4} ${CY - R} L ${CX - 6} ${CY - R + 7}`, threshold: 0.16 }, // Top ->
  { d: `M ${CX + R - 7} ${CY - 6} L ${CX + R} ${CY + 4} L ${CX + R + 7} ${CY - 6}`, threshold: 0.40 }, // Right v
  { d: `M ${CX + 6} ${CY + R - 7} L ${CX - 4} ${CY + R} L ${CX + 6} ${CY + R + 7}`, threshold: 0.64 }, // Bottom <-
  { d: `M ${CX - R - 7} ${CY + 6} L ${CX - R} ${CY - 4} L ${CX - R + 7} ${CY + 6}`, threshold: 0.86 }, // Left ^
]

// Left column order matches visual reading: 01 (top), 04 (bottom)
const LEFT_STAGES = [STAGES[0], STAGES[3]]
// Right column order matches visual reading: 02 (top), 03 (bottom)
const RIGHT_STAGES = [STAGES[1], STAGES[2]]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function AgentLifecycleCycle() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const circleRef = useRef<SVGPathElement | null>(null)
  const arrowRefs = useRef<(SVGPathElement | null)[]>([])
  const nodeRefs = useRef<(SVGGElement | null)[]>([])
  const connRefs = useRef<(SVGPathElement | null)[]>([])
  const blockRefs = useRef<(HTMLDivElement | null)[]>([])

  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const applyProgress = (p: number) => {
      const circleP = clamp(p / 0.92)
      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = (1 - circleP).toFixed(4)
      }

      ARROWS.forEach((a, i) => {
        const arrowEl = arrowRefs.current[i]
        if (!arrowEl) return
        const ap = clamp((p - a.threshold) / 0.1)
        arrowEl.style.opacity = ap.toFixed(3)
      })

      STAGES.forEach((s, i) => {
        const sp = clamp((p - s.threshold) / 0.16)
        const nodeEl = nodeRefs.current[i]
        if (nodeEl) {
          nodeEl.style.opacity = (0.25 + sp * 0.75).toFixed(3)
          nodeEl.style.transform = `scale(${(0.84 + sp * 0.16).toFixed(3)})`
        }
        const connEl = connRefs.current[i]
        if (connEl) {
          connEl.style.strokeDashoffset = (1 - sp).toFixed(4)
        }
        const blockEl = blockRefs.current[i]
        if (blockEl) {
          blockEl.classList.toggle('is-revealed', sp > 0.15)
        }
      })
    }

    if (prefersReduced) {
      applyProgress(1)
      return
    }

    let raf: number | null = null
    const update = () => {
      raf = null
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const start = vh * 0.92
      const end = vh * 0.34
      const p = clamp((start - rect.top) / Math.max(1, start - end))
      applyProgress(p)
    }

    const onScrollOrResize = () => {
      if (raf === null) raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (raf !== null) window.cancelAnimationFrame(raf)
    }
  }, [])

  const renderBlock = (stage: StageItem) => {
    const Icon = stage.icon
    const idx = STAGES.findIndex(s => s.id === stage.id)
    const isActive = activeId === stage.id
    return (
      <div
        key={stage.id}
        ref={el => {
          blockRefs.current[idx] = el
        }}
        className={`alc-item alc-${stage.side}${isActive ? ' is-active' : ''}`}
        tabIndex={0}
        onMouseEnter={() => setActiveId(stage.id)}
        onMouseLeave={() => setActiveId(curr => (curr === stage.id ? null : curr))}
        onFocus={() => setActiveId(stage.id)}
        onBlur={() => setActiveId(curr => (curr === stage.id ? null : curr))}
      >
        <div className="alc-item-head">
          <span className="alc-item-num">{stage.num}</span>
          <span className="alc-item-icon" aria-hidden="true">
            <Icon size={20} strokeWidth={1.75} />
          </span>
        </div>
        <h3>{stage.title}</h3>
        {stage.bullets.length === 1 ? (
          <p>{stage.bullets[0]}</p>
        ) : (
          <p>{stage.bullets.join(' ')}</p>
        )}
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={`alc-root${activeId ? ' has-active' : ''}`}
      aria-label="Nuroen Agent OS four-stage lifecycle: Build, Orchestrate, Govern, Operate"
    >
      <div className="alc-col alc-col-left">{LEFT_STAGES.map(renderBlock)}</div>

      <div className="alc-center" aria-hidden="true">
        <svg className="alc-svg" viewBox="0 0 460 400" fill="none">
          {/* Outer subtle dashed circular guide */}
          <circle cx={CX} cy={CY} r="158" className="alc-ring-dashed" />

          {/* Faint base circle guide */}
          <circle cx={CX} cy={CY} r={R} className="alc-ring-guide" />

          {/* Scroll-drawn primary clockwise circle */}
          <path
            ref={circleRef}
            d={CIRCLE_PATH}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            className="alc-ring-main"
          />

          {/* Clockwise directional chevron arrows */}
          {ARROWS.map((a, i) => (
            <path
              key={i}
              ref={el => {
                arrowRefs.current[i] = el
              }}
              d={a.d}
              className="alc-arrow"
            />
          ))}

          {/* Angled connector lines extending to the 4 stage info blocks */}
          {STAGES.map((s, i) => {
            const isActive = activeId === s.id
            return (
              <path
                key={s.id}
                ref={el => {
                  connRefs.current[i] = el
                }}
                d={s.connector}
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
                className={`alc-conn${isActive ? ' is-active' : ''}`}
              />
            )
          })}

          {/* Four numbered circular nodes around the circumference */}
          {STAGES.map((s, i) => {
            const isActive = activeId === s.id
            return (
              <g
                key={s.id}
                ref={el => {
                  nodeRefs.current[i] = el
                }}
                className={`alc-node${isActive ? ' is-active' : ''}`}
                style={{ transformOrigin: `${s.node[0]}px ${s.node[1]}px` }}
                onMouseEnter={() => setActiveId(s.id)}
                onMouseLeave={() => setActiveId(curr => (curr === s.id ? null : curr))}
              >
                <circle cx={s.node[0]} cy={s.node[1]} r="20" className="alc-node-circle" />
                <text
                  x={s.node[0]}
                  y={s.node[1]}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="alc-node-text"
                >
                  {s.num}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="alc-col alc-col-right">{RIGHT_STAGES.map(renderBlock)}</div>
    </div>
  )
}
