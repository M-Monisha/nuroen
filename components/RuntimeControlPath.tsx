'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Database,
  FileText,
  Gauge,
  ShieldCheck,
  Target,
  UserCheck,
} from 'lucide-react'

const CHECKPOINTS = [
  {
    num: '01',
    title: 'Scope / grounding',
    desc: 'Is the request within mandate and supported by permitted knowledge?',
    icon: Target,
  },
  {
    num: '02',
    title: 'Confidence',
    desc: 'Is the evidence sufficiently reliable to proceed?',
    icon: Gauge,
  },
  {
    num: '03',
    title: 'Policy',
    desc: 'Is the exact proposed action permitted?',
    icon: ShieldCheck,
  },
  {
    num: '04',
    title: 'Human approval',
    desc: 'Does an authorized person need to intervene?',
    icon: UserCheck,
  },
  {
    num: '05',
    title: 'Budget',
    desc: 'Is the next operation within its resource envelope?',
    icon: Database,
  },
  {
    num: '06',
    title: 'Audit',
    desc: 'Capture evidence across the run.',
    icon: FileText,
  },
]

export default function RuntimeControlPath() {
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
      className={`rcpg-root${visible ? ' is-visible' : ''}`}
      role="region"
      aria-label="The runtime control path"
    >
      <div className="rcpg-head">
        <span className="rcpg-eyebrow">
          <ShieldCheck size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>Control Checkpoints</span>
        </span>
        <h2 className="rcpg-heading">The runtime control path</h2>
        <p className="rcpg-sub">
          Six sequential gates evaluated before and during every governed action.
        </p>
      </div>

      <div className="rcpg-grid">
        {CHECKPOINTS.map((item, idx) => {
          const Icon = item.icon
          const showRowArrow = idx !== 2 && idx !== 5
          return (
            <div className="rcpg-cell" key={item.num}>
              <article
                className="rcpg-card"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className="rcpg-card-top">
                  <span className="rcpg-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="rcpg-num">{item.num}</span>
                </div>
                <h3 className="rcpg-title">{item.title}</h3>
                <p className="rcpg-desc">{item.desc}</p>
              </article>
              {showRowArrow && (
                <ArrowRight
                  className="rcpg-arrow"
                  size={15}
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
