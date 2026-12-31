'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AudioLines,
  Layers,
  Mic,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from 'lucide-react'

interface WorkflowStage {
  id: string
  num: string
  title: string
  desc: string
  icon: LucideIcon
}

const STAGES: WorkflowStage[] = [
  {
    id: 'listen',
    num: '01',
    title: 'Listen and understand',
    desc: "Capture the user's request and relevant details through speech, using the configured voice and language capabilities.",
    icon: AudioLines,
  },
  {
    id: 'clarify',
    num: '02',
    title: 'Clarify and validate',
    desc: 'Identify missing information, ask follow-up questions and validate captured fields against configured requirements.',
    icon: ShieldCheck,
  },
  {
    id: 'connect',
    num: '03',
    title: 'Connect to workflows',
    desc: 'Pass structured information into an agent or business workflow for retrieval, checks, recommendations and permitted actions.',
    icon: Layers,
  },
  {
    id: 'handover',
    num: '04',
    title: 'Handover and follow up',
    desc: 'Route exceptions and sensitive decisions to the appropriate human team and maintain a record of the interaction where configured.',
    icon: UserCheck,
  },
]

// Overlapping sine-wave SVG paths (double-width 640px for seamless continuous horizontal flow)
const SINE_WAVES = [
  { amp: 18, phase: 0, opacity: 0.42, width: 1.25, speed: '9s' },
  { amp: 15, phase: 0.7, opacity: 0.32, width: 1.1, speed: '11s' },
  { amp: 12, phase: 1.4, opacity: 0.25, width: 1.0, speed: '13s' },
  { amp: 9, phase: 2.1, opacity: 0.19, width: 0.95, speed: '10s' },
  { amp: 21, phase: 2.8, opacity: 0.2, width: 0.9, speed: '14s' },
  { amp: 6, phase: 3.5, opacity: 0.16, width: 0.85, speed: '8.5s' },
]

function buildSinePath(amp: number, phase: number): string {
  const width = 640
  const cy = 28
  const step = 8
  const pts: string[] = []
  for (let x = 0; x <= width; x += step) {
    const t = (x / 320) * Math.PI * 2
    const y = cy + Math.sin(t + phase) * amp
    pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
}

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function IcarusVoiceWorkflow() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const lineRef = useRef<SVGPathElement | null>(null)
  const [activeIdx, setActiveIdx] = useState<number>(0)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [revealedCount, setRevealedCount] = useState<number>(1)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const applyProgress = (p: number) => {
      if (lineRef.current) {
        lineRef.current.style.strokeDashoffset = (1 - p).toFixed(4)
      }
      const count = p >= 0.78 ? 4 : p >= 0.52 ? 3 : p >= 0.26 ? 2 : 1
      setRevealedCount(prev => (prev === count ? prev : count))
      const idx = p >= 0.86 ? 3 : p >= 0.58 ? 2 : p >= 0.30 ? 1 : 0
      setActiveIdx(prev => (prev === idx ? prev : idx))
    }

    if (prefersReduced) {
      applyProgress(1)
      setActiveIdx(0)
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

  const focusIdx = hoveredIdx !== null ? hoveredIdx : activeIdx

  return (
    <div
      ref={rootRef}
      className="ivw-root"
      aria-label="Icarus Voice workflow from conversation to resolution"
    >
      {/* Left column (~30%): Badge, Heading, Description & Flowing SVG Sine-Wave */}
      <div className="ivw-left">
        <span className="ivw-badge">
          <Mic size={14} strokeWidth={1.85} aria-hidden="true" />
          Voice Capabilities
        </span>
        <h2>
          From conversation
          <br />
          to resolution
        </h2>
        <p className="ivw-lead">
          A structured voice flow that captures a request, validates it, connects to business
          workflows and closes the loop with the right handover.
        </p>

        {/* Continuous overlapping animated SVG sine-wave paths */}
        <div className="ivw-wave-wrap" aria-hidden="true">
          <svg className="ivw-wave-svg" viewBox="0 0 320 56" fill="none" preserveAspectRatio="none">
            {SINE_WAVES.map((w, i) => (
              <path
                key={i}
                d={buildSinePath(w.amp, w.phase)}
                stroke={`rgba(24,24,24,${w.opacity})`}
                strokeWidth={w.width}
                strokeLinecap="round"
                fill="none"
                className="ivw-wave-path"
                style={{
                  animationDuration: w.speed,
                  animationDirection: i % 2 === 0 ? 'normal' : 'reverse',
                }}
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Right column (~70%): Single unified 4-stage horizontal workflow container */}
      <div className="ivw-board">
        {/* Continuous curved horizontal SVG path connecting the 4 stage icons */}
        <svg
          className="ivw-conn-svg"
          viewBox="0 0 800 84"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 100 32 H 196 C 218 32, 218 58, 250 58 H 300 C 330 58, 330 32, 356 32 H 396 C 418 32, 418 58, 450 58 H 500 C 530 58, 530 32, 556 32 H 596 C 618 32, 618 58, 650 58 H 700 C 728 58, 738 32, 756 32"
            className="ivw-conn-guide"
          />
          <path
            ref={lineRef}
            d="M 100 32 H 196 C 218 32, 218 58, 250 58 H 300 C 330 58, 330 32, 356 32 H 396 C 418 32, 418 58, 450 58 H 500 C 530 58, 530 32, 556 32 H 596 C 618 32, 618 58, 650 58 H 700 C 728 58, 738 32, 756 32"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            className="ivw-conn-draw"
          />
          {/* Small connection nodes */}
          <circle cx="138" cy="32" r="4" className="ivw-node is-hollow" />
          <circle cx="338" cy="32" r="3.5" className="ivw-node" />
          <circle cx="538" cy="32" r="3.5" className="ivw-node" />
          <circle cx="756" cy="32" r="3.5" className="ivw-node" />
        </svg>

        <div className="ivw-stages">
          {STAGES.map((stage, i) => {
            const Icon = stage.icon
            const isActive = i === focusIdx
            const isShown = i < revealedCount
            return (
              <article
                key={stage.id}
                className={`ivw-stage${isActive ? ' is-active' : ''}${isShown ? ' is-shown' : ''}`}
                tabIndex={0}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(i)}
                onBlur={() => setHoveredIdx(null)}
              >
                <span className="ivw-icon-box" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <span className="ivw-num">{stage.num}</span>
                <h3>{stage.title}</h3>
                <p>{stage.desc}</p>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
