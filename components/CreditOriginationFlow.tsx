'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  FileCheck2,
  Layers,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react'

const STAGES = [
  {
    num: '01',
    phase: 'Enterprise & Design-time',
    title: 'Bounded responsibilities',
    desc: 'A bank sets eligibility, data access and credit-officer authority. At design time, voice, verification and credit-assessment agents receive bounded responsibilities; none can independently approve a loan.',
    icon: Layers,
  },
  {
    num: '02',
    phase: 'Runtime check',
    title: 'Conflict intercepted',
    desc: "An applicant's declared income conflicts with the supporting evidence. Runtime checks prevent an unsupported eligibility result or unauthorized record update.",
    icon: AlertTriangle,
  },
  {
    num: '03',
    phase: 'Exception handling',
    title: 'Route, wait & recheck',
    desc: 'The workflow routes the exception to the officer and requests missing evidence through an approved channel. Permitted work can proceed; the restricted action awaits resolution. When evidence returns, recheck the current rules, permissions and required approval before advancing.',
    icon: UserCheck,
  },
  {
    num: '04',
    phase: 'Post-execution',
    title: 'Officer decision & audit',
    desc: 'The officer owns the credit decision; audit evidence records the exception, decision and outcome.',
    icon: FileCheck2,
  },
]

export default function CreditOriginationFlow() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={rootRef}
      className={`cof-root${visible ? ' is-visible' : ''}`}
      role="region"
      aria-label="Governance in practice: governed credit origination"
    >
      <div className="cof-head">
        <div className="cof-head-left">
          <span className="cof-eyebrow">
            <ShieldCheck size={13} strokeWidth={1.85} aria-hidden="true" />
            <span>In Practice</span>
          </span>
          <h2 className="cof-heading">
            Governance in practice:
            <span> governed credit origination</span>
          </h2>
        </div>
        <div className="cof-guardrail">
          <Lock size={15} strokeWidth={1.85} aria-hidden="true" />
          <span>No agent can independently approve a loan</span>
        </div>
      </div>

      {/* Horizontal connecting track on desktop */}
      <div className="cof-track" aria-hidden="true">
        <span className="cof-track-line" />
      </div>

      <div className="cof-grid">
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon
          return (
            <article
              key={stage.num}
              className="cof-card"
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <span className="cof-dot" aria-hidden="true" />
              <div className="cof-card-top">
                <span className="cof-icon" aria-hidden="true">
                  <Icon size={17} strokeWidth={1.85} />
                </span>
                <span className="cof-num">{stage.num}</span>
              </div>
              <span className="cof-phase">{stage.phase}</span>
              <h3 className="cof-title">{stage.title}</h3>
              <p className="cof-desc">{stage.desc}</p>
            </article>
          )
        })}
      </div>
    </div>
  )
}
