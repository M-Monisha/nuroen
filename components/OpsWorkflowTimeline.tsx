'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Database,
  Plug,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'

interface WorkflowStep {
  id: string
  num: string
  title: string
  desc: string
  icon: LucideIcon
}

const STEPS: WorkflowStep[] = [
  {
    id: 'understand',
    num: '01',
    title: 'Understand',
    desc: 'Enrich alerts, incidents and exceptions with relevant system records, runbooks, recent changes and operational history.',
    icon: Plug,
  },
  {
    id: 'investigate',
    num: '02',
    title: 'Investigate',
    desc: 'Assemble evidence, identify gaps and organize competing hypotheses so teams can assess what requires attention.',
    icon: Database,
  },
  {
    id: 'coordinate',
    num: '03',
    title: 'Coordinate',
    desc: 'Route work to the appropriate operational owner, specialist agent or human reviewer.',
    icon: Users,
  },
  {
    id: 'act',
    num: '04',
    title: 'Act with control',
    desc: 'Prepare recommended actions or invoke approved operations where integrations and execution policies allow.',
    icon: ShieldCheck,
  },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function OpsWorkflowTimeline() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const fillRef = useRef<HTMLElement | null>(null)
  const vFillRef = useRef<HTMLElement | null>(null)
  const [activeIdx, setActiveIdx] = useState<number>(0)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const applyProgress = (p: number) => {
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`
      }
      if (vFillRef.current) {
        vFillRef.current.style.transform = `scaleY(${p.toFixed(4)})`
      }
      // Four milestones live at 0, 1/3, 2/3, 1 along the connecting line
      const idx =
        p >= 0.88 ? 3 : p >= 0.56 ? 2 : p >= 0.24 ? 1 : 0
      setActiveIdx(prev => (prev === idx ? prev : idx))
    }

    if (prefersReduced) {
      applyProgress(1)
      return
    }

    let raf: number | null = null
    let currentP = 0
    let initialized = false

    const tick = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const start = vh * 0.9
      const end = vh * 0.34
      const targetP = clamp((start - rect.top) / Math.max(1, start - end))

      if (!initialized) {
        currentP = targetP
        initialized = true
      } else {
        const diff = targetP - currentP
        if (Math.abs(diff) < 0.001) {
          currentP = targetP
        } else {
          currentP += diff * 0.16
        }
      }

      applyProgress(currentP)

      if (Math.abs(targetP - currentP) >= 0.001) {
        raf = window.requestAnimationFrame(tick)
      } else {
        raf = null
      }
    }

    const scheduleTick = () => {
      if (raf === null) raf = window.requestAnimationFrame(tick)
    }

    tick()
    window.addEventListener('scroll', scheduleTick, { passive: true })
    window.addEventListener('resize', scheduleTick, { passive: true })

    return () => {
      window.removeEventListener('scroll', scheduleTick)
      window.removeEventListener('resize', scheduleTick)
      if (raf !== null) window.cancelAnimationFrame(raf)
    }
  }, [])

  const focusIdx = hoveredIdx !== null ? hoveredIdx : activeIdx

  return (
    <div
      ref={rootRef}
      className="owt-root"
      aria-label="Operations Workbench workflow: Understand, Investigate, Coordinate, Act with control"
    >
      {/* Desktop horizontal connecting timeline aligned above panel centers */}
      <div className="owt-rail" aria-hidden="true">
        <span className="owt-line-base" />
        <i ref={fillRef} className="owt-line-fill" />
        {STEPS.map((step, i) => {
          const isReached = i <= activeIdx
          const isFocused = i === focusIdx
          return (
            <span
              key={step.id}
              className={`owt-dot-slot${isReached ? ' is-reached' : ''}${isFocused ? ' is-focused' : ''}`}
            >
              <span className="owt-dot-ring">
                <i className="owt-dot-core" />
              </span>
            </span>
          )
        })}
      </div>

      {/* Mobile vertical timeline rail */}
      <div className="owt-vrail" aria-hidden="true">
        <span className="owt-vline-base" />
        <i ref={vFillRef} className="owt-vline-fill" />
      </div>

      {/* Four equally sized horizontal panels */}
      <div className="owt-grid">
        {STEPS.map((step, i) => {
          const Icon = step.icon
          const isReached = i <= activeIdx
          const isFocused = i === focusIdx
          return (
            <article
              key={step.id}
              className={`owt-panel${isReached ? ' is-reached' : ''}${isFocused ? ' is-focused' : ''}`}
              tabIndex={0}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(i)}
              onBlur={() => setHoveredIdx(null)}
            >
              <span className="owt-vdot" aria-hidden="true">
                <i className="owt-dot-core" />
              </span>
              <div className="owt-head">
                <span className="owt-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span className="owt-num">{step.num}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          )
        })}
      </div>
    </div>
  )
}
