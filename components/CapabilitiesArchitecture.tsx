'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowRight,
  GitBranch,
  Lock,
  Plug,
  Server,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

interface CapabilityItem {
  id: string
  index: number
  icon: LucideIcon
  name: string
  desc: string
  href: string
  side: 'left' | 'right'
  layer: 0 | 1 | 2 | 3
  path: string
  start: [number, number]
  end: [number, number]
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'builder',
    index: 0,
    icon: Sparkles,
    name: 'Builder & Studio',
    desc: 'Design agents around the way work actually happens — define instructions, knowledge, tools, workflows and tests before release.',
    href: '/platform/builder-and-studio',
    side: 'left',
    layer: 0,
    path: 'M 4 86 C 92 86, 98 202, 186 202',
    start: [4, 86],
    end: [186, 202],
  },
  {
    id: 'integrations',
    index: 1,
    icon: Plug,
    name: 'Integrations',
    desc: 'Connect agentic workflows to CRM, ERP, ticketing, data platforms and knowledge repositories with explicit read/write permissions.',
    href: '/platform/integrations',
    side: 'left',
    layer: 1,
    path: 'M 4 270 C 84 270, 96 254, 182 254',
    start: [4, 270],
    end: [182, 254],
  },
  {
    id: 'deploy',
    index: 2,
    icon: Server,
    name: 'Deploy & Sovereignty',
    desc: 'Choose managed SaaS, dedicated environments, self-hosted or restricted deployments aligned with data and model residency.',
    href: '/platform/deploy-and-sovereignty',
    side: 'left',
    layer: 3,
    path: 'M 4 454 C 92 454, 98 344, 186 344',
    start: [4, 454],
    end: [186, 344],
  },
  {
    id: 'orchestration',
    index: 3,
    icon: GitBranch,
    name: 'Orchestration',
    desc: 'Coordinate specialist agents, deterministic business rules, shared case context and human reviewers around one outcome.',
    href: '/platform/orchestration',
    side: 'right',
    layer: 0,
    path: 'M 556 86 C 468 86, 462 202, 374 202',
    start: [556, 86],
    end: [374, 202],
  },
  {
    id: 'governance',
    index: 4,
    icon: ShieldCheck,
    name: 'Runtime Governance',
    desc: 'Evaluate every proposed action against scope, confidence, policy, human approval, budget and audit controls while work is underway.',
    href: '/platform/runtime-governance',
    side: 'right',
    layer: 2,
    path: 'M 556 270 C 476 270, 464 298, 378 298',
    start: [556, 270],
    end: [378, 298],
  },
  {
    id: 'trust',
    index: 5,
    icon: Lock,
    name: 'Trust & Security',
    desc: 'Design identity boundaries, data protection, action separation, untrusted-input defense and execution evidence across the lifecycle.',
    href: '/platform/trust-and-security',
    side: 'right',
    layer: 3,
    path: 'M 556 454 C 468 454, 462 344, 374 344',
    start: [556, 454],
    end: [374, 344],
  },
]

const LEFT_ITEMS = CAPABILITIES.filter(c => c.side === 'left')
const RIGHT_ITEMS = CAPABILITIES.filter(c => c.side === 'right')
const LAYERS = [0, 1, 2, 3] as const

export default function CapabilitiesArchitecture() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const activeItem = CAPABILITIES.find(c => c.id === activeId) ?? null
  const activeLayer = activeItem ? activeItem.layer : null

  const renderItem = (cap: CapabilityItem) => {
    const Icon = cap.icon
    const isActive = activeId === cap.id
    return (
      <Link
        key={cap.id}
        href={cap.href}
        className={`cap-node${isActive ? ' is-active' : ''}`}
        onMouseEnter={() => setActiveId(cap.id)}
        onMouseLeave={() => setActiveId(curr => (curr === cap.id ? null : curr))}
        onFocus={() => setActiveId(cap.id)}
        onBlur={() => setActiveId(curr => (curr === cap.id ? null : curr))}
      >
        <span className="cap-node-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.75} />
        </span>
        <div className="cap-node-body">
          <h3>{cap.name}</h3>
          <p>{cap.desc}</p>
          <span className="cap-node-link">
            Explore <ArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
      </Link>
    )
  }

  return (
    <div className={`cap-arch${activeId ? ' has-active' : ''}`}>
      <div className="cap-col cap-col-left">{LEFT_ITEMS.map(renderItem)}</div>

      <div className="cap-center" aria-hidden="true">
        {/* Subtle concentric rings & 6 curved SVG connections */}
        <svg className="cap-svg" viewBox="0 0 560 540" fill="none">
          <circle cx="280" cy="270" r="176" className="cap-ring" />
          <circle cx="280" cy="270" r="224" className="cap-ring cap-ring-outer" />

          {CAPABILITIES.map((cap, idx) => {
            const isActive = activeId === cap.id
            return (
              <g key={cap.id} className={`cap-conn${isActive ? ' is-active' : ''}`}>
                <path d={cap.path} className="cap-conn-base" />
                <path
                  d={cap.path}
                  className="cap-conn-pulse"
                  pathLength={278}
                  style={{ animationDelay: `${idx * 0.55}s` }}
                />
                <path d={cap.path} className="cap-conn-active" />
                <circle cx={cap.start[0]} cy={cap.start[1]} r="4" className="cap-dot cap-dot-start" />
                <circle cx={cap.end[0]} cy={cap.end[1]} r="3.5" className="cap-dot cap-dot-end" />
              </g>
            )
          })}
        </svg>

        {/* Central 4-layer isometric floating Nuroen stack */}
        <div className="cap-stack-wrap">
          <div className="cap-stack">
            {[...LAYERS].reverse().map(layerIdx => {
              const isLayerActive = activeLayer === layerIdx
              return (
                <div
                  key={layerIdx}
                  className={`cap-layer cap-layer-${layerIdx}${isLayerActive ? ' is-active' : ''}`}
                >
                  {layerIdx === 0 && (
                    <img
                      src="/img/symbol_black.png"
                      alt=""
                      className="cap-logo"
                      width={240}
                      height={236}
                    />
                  )}
                </div>
              )
            })}
          </div>
          <div className="cap-stack-shadow" />
        </div>
      </div>

      <div className="cap-col cap-col-right">{RIGHT_ITEMS.map(renderItem)}</div>
    </div>
  )
}
