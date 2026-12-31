'use client'

import { useEffect, useRef } from 'react'
import { Layers, Share2, ShieldCheck, type LucideIcon } from 'lucide-react'

interface FeatureRow {
  id: string
  title: string
  desc: string
  icon: LucideIcon
}

const ROWS: FeatureRow[] = [
  {
    id: 'native',
    title: 'Native model option',
    desc: 'ICARUS provides the native model option.',
    icon: Layers,
  },
  {
    id: 'agent-layer',
    title: 'Intelligent agent layer',
    desc: "Nuroen's associated intelligent agent layer supports task-aware model selection based on capability, data residency, policy and budget. Inference can be placed within the enterprise's approved environment.",
    icon: Share2,
  },
  {
    id: 'governance',
    title: 'Enterprise model governance',
    desc: 'External or customer-provided models may be used where policy permits. Agent OS validates workflows and independently governs tool actions, approvals and execution.',
    icon: ShieldCheck,
  },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function ModelGovernanceSplit() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const headRef = useRef<HTMLDivElement | null>(null)
  const rowRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const applyProgress = (p: number) => {
      if (headRef.current) {
        headRef.current.classList.toggle('is-shown', p > 0.04)
      }
      ROWS.forEach((_, idx) => {
        const row = rowRefs.current[idx]
        if (!row) return
        const segStart = idx * 0.28
        const segEnd = segStart + 0.34
        const segP = clamp((p - segStart) / Math.max(0.01, segEnd - segStart))
        row.style.setProperty('--mgs-seg', segP.toFixed(4))
        row.classList.toggle('is-shown', p >= segStart * 0.72)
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
      const end = vh * 0.32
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

  return (
    <div ref={rootRef} className="mgs-root">
      {/* Subtle monochrome curved linework in the bottom-left background */}
      <svg
        className="mgs-curves"
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M -20 120 C 90 100, 170 155, 210 270"
          stroke="rgba(0,0,0,0.06)"
          strokeWidth="1.2"
        />
        <path
          d="M -20 165 C 70 148, 130 192, 162 270"
          stroke="rgba(0,0,0,0.045)"
          strokeWidth="1.2"
        />
        <path
          d="M -20 212 C 48 198, 92 228, 114 270"
          stroke="rgba(0,0,0,0.035)"
          strokeWidth="1.2"
        />
      </svg>

      <div ref={headRef} className="mgs-left">
        <div className="mgs-eyebrow">
          <span>Capabilities</span>
          <i aria-hidden="true" />
        </div>
        <h2>
          Model intelligence,
          <br />
          orchestration and
          <br />
          governance
        </h2>
      </div>

      <ol className="mgs-list">
        {ROWS.map((row, i) => {
          const Icon = row.icon
          return (
            <li
              key={row.id}
              ref={el => {
                rowRefs.current[i] = el
              }}
              className="mgs-row"
            >
              <span className="mgs-dot" aria-hidden="true" />
              <span className="mgs-icon" aria-hidden="true">
                <Icon size={21} strokeWidth={1.75} />
              </span>
              <div className="mgs-copy">
                <h3>{row.title}</h3>
                <p>{row.desc}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
