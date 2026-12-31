'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Box,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCheck2,
  GitBranch,
  Layers,
  Lock,
  Mic,
  Plug,
  Rocket,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Truck,
  UserCheck,
  Workflow,
  Zap,
} from 'lucide-react'
import type { ReactNode } from 'react'
import BulletText from '@/components/BulletText'

export type EdTone = 'cream' | 'stone' | 'dark'

export type EdIconName =
  | 'layers'
  | 'shield'
  | 'lock'
  | 'server'
  | 'plug'
  | 'cpu'
  | 'database'
  | 'eye'
  | 'workflow'
  | 'branch'
  | 'compass'
  | 'sparkles'
  | 'file'
  | 'target'
  | 'user'
  | 'mic'
  | 'box'
  | 'zap'
  | 'rocket'
  | 'scale'
  | 'truck'

const ICON_MAP = {
  layers: Layers,
  shield: ShieldCheck,
  lock: Lock,
  server: Server,
  plug: Plug,
  cpu: Cpu,
  database: Database,
  eye: Eye,
  workflow: Workflow,
  branch: GitBranch,
  compass: Compass,
  sparkles: Sparkles,
  file: FileCheck2,
  target: Target,
  user: UserCheck,
  mic: Mic,
  box: Box,
  zap: Zap,
  rocket: Rocket,
  scale: Scale,
  truck: Truck,
}

export function pickEdIcon(text: string): EdIconName {
  const t = text.toLowerCase()
  if (/voice|listen|conversation|speech|call|phone/.test(t)) return 'mic'
  if (/handover|human|approval|officer|user|person|people|owner|team|role/.test(t)) return 'user'
  if (/govern|control|policy|compliance|risk|validate|clarify|trust|guardrail|safety/.test(t)) return 'shield'
  if (/security|protect|identity|access|encrypt|untrusted|vault|secret|kill-switch|inject/.test(t)) return 'lock'
  if (/deploy|sovereign|cloud|on-prem|infrastructure|server|host|region|offline|air-gap/.test(t)) return 'server'
  if (/integrat|connect|connector|system|api|interface|erp|crm/.test(t)) return 'plug'
  if (/model|icarus|ai-native|intelligence|reason|compute|research|llm/.test(t)) return 'cpu'
  if (/data|knowledge|document|retriev|record|evidence|memory|contract|source/.test(t)) return 'database'
  if (/audit|observ|monitor|inspect|trace|visibility|log/.test(t)) return 'eye'
  if (/rollout|launch|live|production|scale|milestone/.test(t)) return 'rocket'
  if (/supply|procurement|logistics|inventory|replenish|c-part|lot/.test(t)) return 'truck'
  if (/regulatory|obligation|legal|sox|gdpr|phi|hipaa/.test(t)) return 'scale'
  if (/branch|multi-agent|coordinat|hand-off|handoff|routing|specialist/.test(t)) return 'branch'
  if (/workflow|orchestrat|execut|process|lifecycle|run|build/.test(t)) return 'workflow'
  if (/vision|approach|strategy|selective|focus|design|start|example|architecture/.test(t)) return 'compass'
  if (/value|outcome|benefit|impact|result|measure|accelerat/.test(t)) return 'sparkles'
  if (/accept|check|criteria|verify|test|ready|proof|poc|pot/.test(t)) return 'file'
  if (/product|platform|studio|tool|target|scope|mandate/.test(t)) return 'target'
  if (/live|runtime|action|instant|fast/.test(t)) return 'zap'
  return 'layers'
}

export interface EdItem {
  title: string
  body: string
  icon?: EdIconName
  eyebrow?: string
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

function IconEl({ name, size = 18, strokeWidth = 1.8 }: { name: EdIconName; size?: number; strokeWidth?: number }) {
  const Cmp = ICON_MAP[name]
  return <Cmp size={size} strokeWidth={strokeWidth} aria-hidden="true" />
}

export function EdBand({
  tone = 'cream',
  id,
  className = '',
  arcs = false,
  children,
}: {
  tone?: EdTone
  id?: string
  className?: string
  arcs?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={`ed-band ed-tone-${tone}${arcs ? ' has-arcs' : ''}${className ? ` ${className}` : ''}`}>
      <div className="wrap ed-wrap">{children}</div>
    </section>
  )
}

export function EdEyebrow({ label, icon = 'layers' }: { label: string; icon?: EdIconName }) {
  return (
    <span className="ed-eyebrow">
      <IconEl name={icon} size={13} strokeWidth={1.85} />
      <span>{label}</span>
    </span>
  )
}

/* 1. Dark or light architectural 2x2 matrix (modeled on OrchestrationDarkGrid) */
export function EdMatrixSplit({
  eyebrow,
  heading,
  subtitle,
  items,
  icon,
  tone = 'dark',
  id,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  items: EdItem[]
  icon?: EdIconName
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useReveal()
  return (
    <EdBand tone={tone} id={id} arcs={tone !== 'dark'}>
      <div ref={ref} className={`ed-matrix-root${visible ? ' is-visible' : ''}`}>
        <div className="ed-matrix-intro">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <h2 className="ed-h2">{heading}</h2>
          {subtitle && <p className="ed-sub">{subtitle}</p>}
          <span className="ed-rule" aria-hidden="true" />
        </div>

        <div className="ed-matrix-grid">
          {items.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="ed-matrix-cell"
              style={{ transitionDelay: `${idx * 65}ms` }}
            >
              <div className="ed-matrix-top">
                <span className="ed-icon-box">
                  <IconEl name={item.icon ?? pickEdIcon(`${item.title} ${item.body}`)} size={18} />
                </span>
                <span className="ed-num">0{idx + 1}</span>
              </div>
              <h3 className="ed-cell-title">{item.title}</h3>
              <div className="ed-cell-body">
                <BulletText text={item.body} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </EdBand>
  )
}

/* 2. Full-width horizontal pill rows (modeled on .grp-list in Runtime Governance) */
export function EdPillRows({
  eyebrow,
  heading,
  subtitle,
  items,
  icon,
  tone = 'stone',
  id,
  footerNote,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  items: EdItem[]
  icon?: EdIconName
  tone?: EdTone
  id?: string
  footerNote?: string
}) {
  const { ref, visible } = useReveal()
  return (
    <EdBand tone={tone} id={id} arcs={tone !== 'dark'}>
      <div ref={ref} className={`ed-pills-root${visible ? ' is-visible' : ''}`}>
        <div className="ed-head-row">
          <div className="ed-head-left">
            <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
            <h2 className="ed-h2">{heading}</h2>
          </div>
          {subtitle && <p className="ed-head-sub">{subtitle}</p>}
        </div>

        <div className="ed-pills-list">
          {items.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="ed-pill-row"
              style={{ transitionDelay: `${idx * 55}ms` }}
            >
              <div className="ed-pill-head">
                <span className="ed-icon-box">
                  <IconEl name={item.icon ?? pickEdIcon(`${item.title} ${item.body}`)} size={18} />
                </span>
                <h3 className="ed-pill-title">{item.title}</h3>
              </div>
              <span className="ed-pill-div" aria-hidden="true" />
              <div className="ed-pill-body">
                <BulletText text={item.body} />
              </div>
              <svg className="ed-pill-arcs" viewBox="0 0 140 80" fill="none" aria-hidden="true">
                <circle cx="136" cy="84" r="46" stroke="currentColor" strokeWidth="1" />
                <circle cx="136" cy="84" r="70" stroke="currentColor" strokeWidth="1" />
                <circle cx="136" cy="84" r="94" stroke="currentColor" strokeWidth="1" />
              </svg>
            </article>
          ))}
        </div>

        {footerNote && <p className="ed-foot-note">{footerNote}</p>}
      </div>
    </EdBand>
  )
}

/* 3. Connected stage flow board (modeled on CreditOriginationFlow + OpsWorkflowTimeline) */
export function EdFlowTimeline({
  eyebrow,
  heading,
  subtitle,
  steps,
  note,
  icon,
  tone = 'cream',
  id,
  showTrack = true,
  guardrail,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  steps: { title: string; body?: string; eyebrow?: string; icon?: EdIconName }[]
  note?: string
  icon?: EdIconName
  tone?: EdTone
  id?: string
  showTrack?: boolean
  guardrail?: string
}) {
  const { ref, visible } = useReveal()
  const cols =
    steps.length === 4 ? 4 : steps.length === 5 ? 5 : steps.length === 6 ? 3 : Math.min(4, Math.max(2, steps.length))
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`ed-flow-root${visible ? ' is-visible' : ''}`}>
        <div className="ed-head-row">
          <div className="ed-head-left">
            <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-sub">{subtitle}</p>}
          </div>
          {guardrail && (
            <div className="ed-guardrail">
              <Lock size={14} strokeWidth={1.85} aria-hidden="true" />
              <span>{guardrail}</span>
            </div>
          )}
        </div>

        {showTrack && cols >= 4 && (
          <div className="ed-track" aria-hidden="true">
            <span className="ed-track-line" />
          </div>
        )}

        <div className={`ed-flow-grid ed-cols-${cols}`}>
          {steps.map((step, idx) => (
            <article
              key={`${step.title}-${idx}`}
              className="ed-flow-card"
              style={{ transitionDelay: `${idx * 55}ms` }}
            >
              {showTrack && cols >= 4 && <span className="ed-flow-dot" aria-hidden="true" />}
              <div className="ed-matrix-top">
                <span className="ed-icon-box">
                  <IconEl name={step.icon ?? pickEdIcon(`${step.title} ${step.body ?? ''}`)} size={17} />
                </span>
                <span className="ed-num">0{idx + 1}</span>
              </div>
              {step.eyebrow && <span className="ed-step-eyebrow">{step.eyebrow}</span>}
              <h3 className="ed-flow-title">{step.title}</h3>
              {step.body && (
                <div className="ed-flow-body">
                  <BulletText text={step.body} />
                </div>
              )}
              {cols === 3 && idx !== 2 && idx !== steps.length - 1 && (
                <ArrowRight className="ed-flow-arrow" size={15} strokeWidth={1.7} aria-hidden="true" />
              )}
            </article>
          ))}
        </div>

        {note && (
          <div className="ed-note-strip">
            <span className="ed-note-dot" aria-hidden="true" />
            <p>{note}</p>
          </div>
        )}
      </div>
    </EdBand>
  )
}

/* 4. Editorial split with left heading + right vertical connected timeline (modeled on ModelGovernanceSplit) */
export function EdSplitTimeline({
  eyebrow,
  heading,
  subtitle,
  points,
  icon,
  tone = 'cream',
  id,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  points: { title?: string; body: string; icon?: EdIconName }[]
  icon?: EdIconName
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useReveal()
  return (
    <EdBand tone={tone} id={id} arcs={tone !== 'dark'}>
      <div ref={ref} className={`ed-split-root${visible ? ' is-visible' : ''}`}>
        <div className="ed-split-left">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <h2 className="ed-h2">{heading}</h2>
          {subtitle && <p className="ed-sub">{subtitle}</p>}
          <span className="ed-rule" aria-hidden="true" />
        </div>

        <ol className="ed-vtl">
          {points.map((pt, idx) => {
            const isLast = idx === points.length - 1
            return (
              <li
                key={idx}
                className="ed-vtl-item"
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div className="ed-vtl-rail" aria-hidden="true">
                  <span className="ed-vtl-icon">
                    <IconEl name={pt.icon ?? pickEdIcon(`${pt.title ?? ''} ${pt.body}`)} size={17} />
                  </span>
                  {!isLast && <span className="ed-vtl-line" />}
                </div>
                <div className="ed-vtl-content">
                  <span className="ed-vtl-num">0{idx + 1}</span>
                  {pt.title && <h3>{pt.title}</h3>}
                  <p>{pt.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </EdBand>
  )
}

/* 5. Dual side-by-side vertical timelines (modeled on OpsAccountabilityTimelines) */
export function EdDualTimelines({
  eyebrow,
  heading,
  columns,
  tone = 'cream',
  id,
}: {
  eyebrow: string
  heading?: string
  columns: {
    id?: string
    title: string
    icon?: EdIconName
    points: string[]
  }[]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`ed-dual-root${visible ? ' is-visible' : ''}`}>
        {(eyebrow || heading) && (
          <div className="ed-head-row" style={{ marginBottom: 26 }}>
            <div className="ed-head-left">
              <EdEyebrow label={eyebrow} icon="layers" />
              {heading && <h2 className="ed-h2">{heading}</h2>}
            </div>
          </div>
        )}
        <div className="ed-dual-grid">
          {columns.map((col, ci) => (
            <article key={col.title} id={col.id} className="ed-dual-col">
              <div className="ed-dual-head">
                <span className="ed-icon-box">
                  <IconEl name={col.icon ?? pickEdIcon(col.title)} size={18} />
                </span>
                <h3>{col.title}</h3>
              </div>
              <ol className="ed-dual-list">
                {col.points.map((pt, idx) => {
                  const isLast = idx === col.points.length - 1
                  return (
                    <li
                      key={idx}
                      className="ed-dual-item"
                      style={{ transitionDelay: `${(ci * 2 + idx) * 55}ms` }}
                    >
                      <div className="ed-dual-rail" aria-hidden="true">
                        <span className="ed-dual-num">0{idx + 1}</span>
                        {!isLast && <span className="ed-dual-line" />}
                      </div>
                      <p>{pt}</p>
                    </li>
                  )
                })}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </EdBand>
  )
}

/* 6. Clean editorial 2-column statement / capability card band */
export function EdCardBoard({
  eyebrow,
  heading,
  subtitle,
  items,
  cols = 3,
  icon,
  tone = 'stone',
  id,
  footerNote,
  centered = false,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  items: EdItem[]
  cols?: 2 | 3 | 4
  icon?: EdIconName
  tone?: EdTone
  id?: string
  footerNote?: string
  centered?: boolean
}) {
  const { ref, visible } = useReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`ed-board-root${visible ? ' is-visible' : ''}`}>
        <div className={`ed-head-row${centered ? ' is-center' : ''}`}>
          <div className="ed-head-left">
            <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-sub">{subtitle}</p>}
          </div>
        </div>

        <div className={`ed-board-grid ed-cols-${cols}`}>
          {items.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="ed-board-card"
              style={{ transitionDelay: `${idx * 55}ms` }}
            >
              <div className="ed-matrix-top">
                <span className="ed-icon-box">
                  <IconEl name={item.icon ?? pickEdIcon(`${item.title} ${item.body}`)} size={18} />
                </span>
                {item.eyebrow ? (
                  <span className="ed-num">{item.eyebrow}</span>
                ) : (
                  <span className="ed-num">0{idx + 1}</span>
                )}
              </div>
              <h3 className="ed-cell-title">{item.title}</h3>
              {item.body && (
                <div className="ed-cell-body">
                  <BulletText text={item.body} />
                </div>
              )}
            </article>
          ))}
        </div>

        {footerNote && <p className="ed-foot-note">{footerNote}</p>}
      </div>
    </EdBand>
  )
}

/* 7. Clean unboxed editorial statement split (for closing prose, outcomes, callouts) */
export function EdStatementSplit({
  eyebrow,
  heading,
  paragraphs,
  icon,
  tone = 'cream',
  id,
  cta,
}: {
  eyebrow: string
  heading: string
  paragraphs: string[]
  icon?: EdIconName
  tone?: EdTone
  id?: string
  cta?: ReactNode
}) {
  const { ref, visible } = useReveal()
  return (
    <EdBand tone={tone} id={id} arcs={tone !== 'dark'}>
      <div ref={ref} className={`ed-stmt-root${visible ? ' is-visible' : ''}`}>
        <div className="ed-stmt-left">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <h2 className="ed-h2">{heading}</h2>
          <span className="ed-rule" aria-hidden="true" />
        </div>
        <div className="ed-stmt-right">
          {paragraphs.map((p, i) => (
            <div key={i} className="ed-stmt-p">
              <BulletText text={p} />
            </div>
          ))}
          {cta && <div className="ed-stmt-cta">{cta}</div>}
        </div>
      </div>
    </EdBand>
  )
}

/* 8. Architectural monochrome comparison matrix table */
export function EdComparisonTable({
  eyebrow,
  heading,
  subtitle,
  headers,
  rows,
  tone = 'stone',
  id,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  headers: string[]
  rows: string[][]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`ed-tbl-root${visible ? ' is-visible' : ''}`}>
        <div className="ed-head-row" style={{ marginBottom: 24 }}>
          <div className="ed-head-left">
            <EdEyebrow label={eyebrow} icon="layers" />
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-sub">{subtitle}</p>}
          </div>
        </div>
        <div className="ed-tbl-wrap">
          <table className="ed-tbl">
            <thead>
              <tr>
                {headers.map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </EdBand>
  )
}
