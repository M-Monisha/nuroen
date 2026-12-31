'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowRightCircle,
  FileText,
  Inbox,
  Layers,
  ShieldCheck,
  User,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react'

interface LendingStep {
  num: string
  title: string
  desc: string
  icon: LucideIcon
}

interface DiffRow {
  num: string
  title: string
  desc: string
  icon: LucideIcon
}

const LENDING_STEPS: LendingStep[] = [
  { num: '01', title: 'Intake', desc: 'An intake component collects information.', icon: Inbox },
  { num: '02', title: 'Document check', desc: 'A document component checks completeness.', icon: FileText },
  { num: '03', title: 'Policy', desc: 'A policy component retrieves relevant criteria.', icon: ShieldCheck },
  { num: '04', title: 'Coordinator', desc: 'A coordinator reconciles those findings and prepares the case for a credit officer.', icon: Layers },
  { num: '05', title: 'Next step', desc: 'The workflow may request additional information or proceed to the next authorized stage.', icon: ArrowRightCircle },
]

const DIFF_ROWS: DiffRow[] = [
  { num: '01', title: 'Defined responsibility', desc: 'An agent is a component with a defined responsibility.', icon: User },
  { num: '02', title: 'Coordinated execution', desc: 'An orchestrated system coordinates those components to deliver a business outcome.', icon: Layers },
  { num: '03', title: 'Controlled participation', desc: 'Deterministic rules, integrations and reviewers can participate without requiring every step to use an LLM.', icon: Zap },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function OrchestrationCloserLook() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const applyProgress = (p: number) => {
      LENDING_STEPS.forEach((_, idx) => {
        const stepEl = stepRefs.current[idx]
        if (!stepEl) return
        const segStart = idx * 0.18
        const segEnd = segStart + 0.24
        const segP = clamp((p - segStart) / Math.max(0.01, segEnd - segStart))
        stepEl.style.setProperty('--ocl-seg', segP.toFixed(4))
        stepEl.classList.toggle('is-shown', p >= segStart * 0.7)
      })
    }

    if (prefersReduced) {
      setVisible(true)
      applyProgress(1)
      return
    }

    let raf: number | null = null
    const update = () => {
      raf = null
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const start = vh * 0.92
      const end = vh * 0.26
      const p = clamp((start - rect.top) / Math.max(1, start - end))
      if (p > 0.02) setVisible(true)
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
    <div ref={rootRef} className={`ocl-root${visible ? ' is-visible' : ''}`}>
      {/* Centered section header */}
      <div className="ocl-head">
        <div className="ocl-eyebrow">
          <i aria-hidden="true" />
          <span>Orchestration</span>
          <i aria-hidden="true" />
        </div>
        <h2>A closer look at orchestration</h2>
        <p>A practical example and what sets it apart.</p>
      </div>

      {/* Two side-by-side editorial areas */}
      <div className="ocl-grid">
        {/* Left: Lending workflow vertical timeline */}
        <article className="ocl-panel">
          <div className="ocl-panel-head">
            <span className="ocl-head-icon" aria-hidden="true">
              <Workflow size={20} strokeWidth={1.75} />
            </span>
            <h3>Example: a lending workflow</h3>
          </div>

          <ol className="ocl-tl">
            {LENDING_STEPS.map((step, i) => {
              const Icon = step.icon
              return (
                <li
                  key={step.num}
                  ref={el => {
                    stepRefs.current[i] = el
                  }}
                  className="ocl-step"
                >
                  <span className="ocl-dot" aria-hidden="true" />
                  <span className="ocl-step-icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <p className="ocl-step-copy">
                    <strong>{step.title}</strong>
                    <span className="ocl-sep" aria-hidden="true"> – </span>
                    <span>{step.desc}</span>
                  </p>
                </li>
              )
            })}
          </ol>
        </article>

        {/* Right: What makes multi-agent orchestration different? */}
        <article className="ocl-panel">
          <div className="ocl-panel-head">
            <span className="ocl-head-icon" aria-hidden="true">
              <Workflow size={20} strokeWidth={1.75} />
            </span>
            <h3>What makes multi-agent orchestration different?</h3>
          </div>

          <div className="ocl-rows">
            {DIFF_ROWS.map((row, i) => {
              const Icon = row.icon
              return (
                <div
                  key={row.num}
                  className="ocl-row"
                  style={{ transitionDelay: `${0.12 + i * 0.1}s` }}
                >
                  <span className="ocl-row-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <span className="ocl-row-div" aria-hidden="true" />
                  <div className="ocl-row-copy">
                    <strong>
                      <span className="ocl-row-num">{row.num}</span> — {row.title}
                    </strong>
                    <p>{row.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </article>
      </div>
    </div>
  )
}
