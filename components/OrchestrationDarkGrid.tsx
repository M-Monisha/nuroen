'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Database,
  GitBranch,
  Share2,
  User,
  type LucideIcon,
} from 'lucide-react'

interface GridCell {
  id: string
  title: string
  icon: LucideIcon
  body?: string
  bullets?: string[]
}

const CELLS: GridCell[] = [
  {
    id: 'task',
    title: 'Task coordination',
    icon: Share2,
    body: 'Define which agent or component performs each task and what information it requires.',
  },
  {
    id: 'dependency',
    title: 'Dependency and handoff',
    icon: GitBranch,
    bullets: [
      'Organize sequential steps and conditional branches.',
      'Pass structured results between responsibilities.',
    ],
  },
  {
    id: 'context',
    title: 'Shared business context',
    icon: Database,
    body: 'Design an appropriate case or transaction record so participating components work against the same relevant information.',
  },
  {
    id: 'exception',
    title: 'Exception handling',
    icon: User,
    body: 'Route missing information, conflicting evidence, permission failures and human decisions to defined recovery or escalation paths.',
  },
]

export default function OrchestrationDarkGrid() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`odg-band${visible ? ' is-visible' : ''}`}
      aria-label="Orchestration capabilities"
    >
      <div className="wrap odg-root">
        {/* Left intro column */}
        <div className="odg-left">
          <span className="odg-badge">Orchestration</span>
          <h2>
            Design the
            <br />
            orchestration
          </h2>
          <p>
            A practical orchestration design that keeps work, data and decisions aligned across
            systems.
          </p>
        </div>

        {/* Right single rounded container divided into 4 equal cells */}
        <div className="odg-grid">
          {CELLS.map((cell, i) => {
            const Icon = cell.icon
            return (
              <div
                key={cell.id}
                className="odg-cell"
                style={{ transitionDelay: `${0.08 + i * 0.08}s` }}
              >
                <span className="odg-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <div className="odg-copy">
                  <h3>{cell.title}</h3>
                  {cell.bullets ? (
                    <ul>
                      {cell.bullets.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{cell.body}</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
