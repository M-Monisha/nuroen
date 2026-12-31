'use client'

import { useEffect, useRef, useState } from 'react'
import {
  FileCheck2,
  FileText,
  Layers,
  Server,
  ShieldCheck,
  User,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

interface ArchNode {
  title: string
  sub: string
  icon: LucideIcon
}

const INPUTS: ArchNode[] = [
  { title: 'Intake & Context', sub: 'Structured inputs', icon: Layers },
  { title: 'Document Check', sub: 'Completeness', icon: FileText },
  { title: 'Policy & Rules', sub: 'Deterministic checks', icon: ShieldCheck },
  { title: 'Enterprise Systems', sub: 'Approved interfaces', icon: Server },
]

const OUTPUTS: ArchNode[] = [
  { title: 'Authorized Reviewer', sub: 'Sensitive decisions & exceptions', icon: User },
  { title: 'Permitted Action', sub: 'Verified system update', icon: FileCheck2 },
]

export default function OrchestrationArchitecture() {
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
      { threshold: 0.18 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`oa-frame${visible ? ' is-visible' : ''}`}
      role="region"
      aria-label="Multi-agent orchestration architecture diagram"
    >
      {/* Top Row: Four horizontal connected input stages */}
      <div className="oa-inputs">
        {INPUTS.map((node, i) => {
          const Icon = node.icon
          return (
            <div className="oa-input-slot" key={node.title}>
              <div
                className="oa-node"
                style={{ transitionDelay: `${i * 0.09}s` }}
              >
                <span className="oa-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <div className="oa-copy">
                  <strong>{node.title}</strong>
                  <span>{node.sub}</span>
                </div>
              </div>
              {i < INPUTS.length - 1 && (
                <span
                  className="oa-hconn"
                  aria-hidden="true"
                  style={{ transitionDelay: `${0.14 + i * 0.09}s` }}
                >
                  <i className="oa-hconn-line" />
                  <i className="oa-hconn-pulse" style={{ animationDelay: `${i * 0.5}s` }} />
                  <i className="oa-hconn-dot" />
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Converging vertical connector stem into central coordinator */}
      <div className="oa-stem" aria-hidden="true">
        <span />
      </div>

      {/* Center Focal Point: Wide horizontal black Coordinator & Shared Case Record bar */}
      <div className="oa-center">
        <svg className="oa-center-curves" viewBox="0 0 900 96" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <path d="M -20 26 C 110 14, 150 72, 260 98" stroke="rgba(255,255,255,0.06)" strokeWidth="1.2" />
          <path d="M -20 52 C 90 42, 130 82, 210 98" stroke="rgba(255,255,255,0.04)" strokeWidth="1.2" />
          <path d="M 920 26 C 790 14, 750 72, 640 98" stroke="rgba(255,255,255,0.06)" strokeWidth="1.2" />
          <path d="M 920 52 C 810 42, 770 82, 690 98" stroke="rgba(255,255,255,0.04)" strokeWidth="1.2" />
        </svg>

        <div className="oa-center-inner">
          <span className="oa-center-icon" aria-hidden="true">
            <Workflow size={20} strokeWidth={1.75} />
          </span>
          <span className="oa-center-div" aria-hidden="true" />
          <div className="oa-center-copy">
            <strong>Coordinator &amp; Shared Case Record</strong>
            <span>Dependencies, handoffs &amp; exception paths</span>
          </div>
        </div>
      </div>

      {/* Branching SVG connector lines from center coordinator to two outputs */}
      <svg
        className="oa-branch-svg"
        viewBox="0 0 800 44"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 400 0 V 10 C 400 20, 392 22, 380 22 H 218 C 204 22, 200 26, 200 42"
          pathLength={1}
          strokeDasharray={1}
          className="oa-branch-path"
        />
        <path
          d="M 400 0 V 10 C 400 20, 408 22, 420 22 H 582 C 596 22, 600 26, 600 42"
          pathLength={1}
          strokeDasharray={1}
          className="oa-branch-path"
        />
        <circle cx="200" cy="40" r="3.5" className="oa-branch-dot" />
        <circle cx="600" cy="40" r="3.5" className="oa-branch-dot" />
      </svg>

      {/* Bottom Row: Two balanced output stages */}
      <div className="oa-outputs">
        {OUTPUTS.map((node, i) => {
          const Icon = node.icon
          return (
            <div
              className="oa-node oa-out-node"
              key={node.title}
              style={{ transitionDelay: `${0.56 + i * 0.1}s` }}
            >
              <span className="oa-icon" aria-hidden="true">
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <div className="oa-copy">
                <strong>{node.title}</strong>
                <span>{node.sub}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
