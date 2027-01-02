'use client'

import { useEffect, useRef, useState } from 'react'
import { Box, Hexagon, Layers, ShieldCheck } from 'lucide-react'

const LAYERS = [
  {
    id: 'enterprise',
    label: 'Enterprise',
    desc: 'Data, residency, risk & budget policies',
    icon: Hexagon,
    cy: 46,
    rowY: 32,
  },
  {
    id: 'design-time',
    label: 'Design-time',
    desc: 'Roles, tools, permissions & escalation',
    icon: Layers,
    cy: 106,
    rowY: 96,
  },
  {
    id: 'runtime',
    label: 'Runtime',
    desc: 'Evaluates every proposed action live',
    icon: ShieldCheck,
    cy: 166,
    rowY: 164,
  },
  {
    id: 'post-execution',
    label: 'Post-execution',
    desc: 'Decisions, approvals & outcomes retained',
    icon: Box,
    cy: 226,
    rowY: 230,
  },
]

function IsometricDiamondPlate({
  cy,
  active,
  hovered,
  id,
  onEnter,
  onLeave,
}: {
  cy: number
  active: boolean
  hovered: boolean
  id: string
  onEnter: () => void
  onLeave: () => void
}) {
  const rx = 74
  const ry = 38
  const cx = 82
  const shiftY = hovered ? -3 : 0

  return (
    <g
      className={`glv-svg-plate${active ? ' is-active' : ''}${hovered ? ' is-hovered' : ''}`}
      transform={`translate(0, ${shiftY})`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Soft ambient shadow */}
      <ellipse cx={cx} cy={cy + 14} rx={48} ry={16} fill="rgba(0,0,0,0.06)" />
      {/* 3D thickness lip */}
      <path
        d={`M${cx} ${cy + ry + 5} L${cx - rx} ${cy + 5} L${cx - rx} ${cy} L${cx} ${cy + ry} L${cx + rx} ${cy} L${cx + rx} ${cy + 5} Z`}
        fill={active ? '#0E0E0E' : '#E5D7E5'}
      />
      {/* Main rounded diamond face */}
      <path
        d={`M${cx - 8} ${cy - ry + 4} Q${cx} ${cy - ry} ${cx + 8} ${cy - ry + 4}
            L${cx + rx - 6} ${cy - 3} Q${cx + rx} ${cy} ${cx + rx - 6} ${cy + 3}
            L${cx + 8} ${cy + ry - 4} Q${cx} ${cy + ry} ${cx - 8} ${cy + ry - 4}
            L${cx - rx + 6} ${cy + 3} Q${cx - rx} ${cy} ${cx - rx + 6} ${cy - 3} Z`}
        fill={active ? '#1B1B1B' : '#F8F2F9'}
        stroke={active ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.14)'}
        strokeWidth="1.15"
      />
      {/* Subtle top sheen */}
      <path
        d={`M${cx - 6} ${cy - ry + 6} Q${cx} ${cy - ry + 3} ${cx + 6} ${cy - ry + 6}
            L${cx + rx - 16} ${cy - 4} L${cx} ${cy + ry - 14} L${cx - rx + 16} ${cy - 4} Z`}
        fill={active ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.55)'}
      />
      {/* Centered crisp icon */}
      {id === 'runtime' ? (
        <g transform={`translate(${cx - 10}, ${cy - 10})`} stroke={active ? '#FFFFFF' : '#171717'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M10 1.5L17 4.2V9.6C17 14 14 17.5 10 18.8C6 17.5 3 14 3 9.6V4.2L10 1.5Z" />
          <path d="M7.2 10.2L9.2 12.2L13 8.2" />
        </g>
      ) : id === 'post-execution' ? (
        <g transform={`translate(${cx - 9}, ${cy - 9})`} stroke={active ? '#FFFFFF' : '#171717'} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M9 1.5L15.2 3.9V8.7C15.2 12.6 12.5 15.6 9 16.8C5.5 15.6 2.8 12.6 2.8 8.7V3.9L9 1.5Z" />
          <path d="M6.5 9.2L8.3 11L11.7 7.4" />
        </g>
      ) : (
        <g transform={`translate(${cx - 10}, ${cy - 9})`} stroke={active ? '#FFFFFF' : '#171717'} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M10 2L18 6L10 10L2 6L10 2Z" />
          <path d="M2 10.5L10 14.5L18 10.5" />
          <path d="M2 14.5L10 18.5L18 14.5" />
        </g>
      )}
    </g>
  )
}

export default function GovernanceLevels() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)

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
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={rootRef}
      className={`glv-root${visible ? ' is-visible' : ''}`}
      role="region"
      aria-label="Governance at multiple levels"
    >
      {/* Left editorial column */}
      <div className="glv-intro">
        <span className="glv-pill">
          <Layers size={14} strokeWidth={1.8} aria-hidden="true" />
          <span>Governance</span>
        </span>
        <h2 className="glv-heading">
          Governance at{' '}
          <br />
          multiple levels
        </h2>
        <p className="glv-sub">
          Controls built into design,{' '}
          <br />
          execution and outcomes.
        </p>
        <span className="glv-rule" aria-hidden="true" />
      </div>

      {/* Right column: header + isometric diamond stack + connectors + 4 pill rows */}
      <div className="glv-right">
        <div className="glv-topbar">
          <div className="glv-topbar-left">
            <Layers size={23} strokeWidth={1.9} aria-hidden="true" />
            <span>Layered Governance</span>
          </div>
          <div className="glv-topbar-right">
            <Hexagon size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>Design approval is not blanket authorization</span>
          </div>
        </div>

        <div className="glv-stage">
          {/* Unified SVG: 4 isometric plates + S-bend connectors */}
          <svg
            className="glv-diagram"
            viewBox="0 0 228 268"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* S-bend curved connectors (drawn behind plates) */}
            {LAYERS.map((l) => {
              const isHov = hovered === l.id
              return (
                <g key={`c-${l.id}`}>
                  <path
                    d={`M156 ${l.cy} C178 ${l.cy}, 180 ${l.rowY}, 218 ${l.rowY}`}
                    stroke={isHov ? 'rgba(0,0,0,0.62)' : 'rgba(0,0,0,0.28)'}
                    strokeWidth={isHov ? '1.35' : '1.1'}
                    fill="none"
                  />
                  <circle
                    cx="219"
                    cy={l.rowY}
                    r={isHov ? '2.7' : '2.1'}
                    fill="#171717"
                  />
                </g>
              )
            })}

            {/* Isometric plates rendered bottom-to-top so upper plates overlap cleanly */}
            {[...LAYERS].reverse().map((l) => (
              <IsometricDiamondPlate
                key={l.id}
                id={l.id}
                cy={l.cy}
                active={hovered === l.id}
                hovered={hovered === l.id}
                onEnter={() => setHovered(l.id)}
                onLeave={() => setHovered(null)}
              />
            ))}
          </svg>

          {/* 4 horizontal pill rows */}
          <div className="glv-rows">
            {LAYERS.map((l, idx) => {
              const Icon = l.icon
              const isHighlighted = hovered === l.id
              return (
                <div
                  key={l.id}
                  className={`glv-row${isHighlighted ? ' is-hovered' : ''}`}
                  style={{ transitionDelay: `${idx * 55}ms` }}
                  onMouseEnter={() => setHovered(l.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="glv-row-head">
                    <span className="glv-row-icon">
                      <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <strong className="glv-row-label">{l.label}</strong>
                  </div>
                  <span className="glv-row-divider" aria-hidden="true" />
                  <span className="glv-row-desc">{l.desc}</span>
                  {isHighlighted && (
                    <svg
                      className="glv-row-lines"
                      viewBox="0 0 180 56"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M18 56 C60 34, 118 22, 180 4" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                      <path d="M44 56 C84 38, 134 28, 180 14" stroke="rgba(255,255,255,0.11)" strokeWidth="1" />
                      <path d="M76 56 C112 42, 148 35, 180 26" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                    </svg>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
