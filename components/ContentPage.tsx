import Link from 'next/link'
import { notFound } from 'next/navigation'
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
  Server,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Workflow,
  Zap,
} from 'lucide-react'
import type { ComponentType } from 'react'
import pages from '@/data/content.json'
import VoiceVisual from '@/components/VoiceVisual'
import HeroSignature from '@/components/HeroSignature'
import BulletText from '@/components/BulletText'
import PageVisual from '@/components/visuals/PageVisual'
import AgentLifecycleCycle from '@/components/AgentLifecycleCycle'
import OpsWorkflowTimeline from '@/components/OpsWorkflowTimeline'
import OpsAccountabilityTimelines from '@/components/OpsAccountabilityTimelines'
import IcarusOverview from '@/components/IcarusOverview'
import ModelGovernanceSplit from '@/components/ModelGovernanceSplit'
import IcarusVoiceCapabilities from '@/components/IcarusVoiceCapabilities'
import IcarusVoiceWorkflow from '@/components/IcarusVoiceWorkflow'
import OrchestrationDarkGrid from '@/components/OrchestrationDarkGrid'
import RuntimeControlPath from '@/components/RuntimeControlPath'
import CreditOriginationFlow from '@/components/CreditOriginationFlow'
import OrchestrationCloserLook from '@/components/OrchestrationCloserLook'
import ContinuedContentPage from '@/components/ContinuedContentPage'

const COMPLETED_CONTENT_PAGES = new Set([
  '/platform/agent-os',
  '/platform/ops-workbench',
  '/platform/icarus',
  '/platform/icarus-voice',
  '/platform/orchestration',
  '/platform/runtime-governance',
])

const norm = (s: string) => s.replace(/^Explore /, '').toLowerCase()
const overview: Record<string, string> = { solutions: '/solutions', platform: '/platform', consulting: '/consulting' }
const href = (name: string) => overview[norm(name)] ?? pages.find(p => norm(p.title).replace('nuroen ', '') === norm(name))?.url ?? '/contact'
export const find = (url: string) => pages.find(p => p.url === url)
export const params = (section: string) => pages.filter(p => p.url.startsWith(`/${section}/`)).map(p => ({ slug: p.url.split('/')[2] }))
const anchors: Record<string, string> = { 'Lending & credit': 'lending-credit', 'Cards & payments': 'cards-payments', Underwriting: 'underwriting', Claims: 'claims', 'Clinic operations': 'clinic-operations', 'Claims, TPA & revenue': 'claims-tpa-revenue', 'C-parts & replenishment': 'c-parts-replenishment', 'Lot traceability': 'lot-traceability' }

type IconComp = ComponentType<{ size?: number; strokeWidth?: number }>

const pickIcon = (text: string): IconComp => {
  const t = text.toLowerCase()
  if (/voice|listen|conversation|speech/.test(t)) return Mic
  if (/handover|human|approval|officer|user/.test(t)) return UserCheck
  if (/govern|control|policy|compliance|risk|validate|clarify|trust/.test(t)) return ShieldCheck
  if (/security|protect|identity|access|encrypt|untrusted/.test(t)) return Lock
  if (/deploy|sovereign|cloud|on-prem|infrastructure|server|host/.test(t)) return Server
  if (/integrat|connect|connector|system|api/.test(t)) return Plug
  if (/model|icarus|ai-native|intelligence|reason|compute|research/.test(t)) return Cpu
  if (/data|knowledge|document|retriev|record|evidence|memory/.test(t)) return Database
  if (/audit|observ|monitor|inspect|trace|visibility/.test(t)) return Eye
  if (/workflow|orchestrat|execut|process|lifecycle|run|build/.test(t)) return Workflow
  if (/branch|multi-agent|coordinat|hand-off|routing/.test(t)) return GitBranch
  if (/vision|approach|strategy|selective|focus|design|start|example/.test(t)) return Compass
  if (/value|outcome|benefit|impact|result|scale/.test(t)) return Sparkles
  if (/accept|check|criteria|verify|test/.test(t)) return FileCheck2
  if (/product|platform|studio|tool|target|scope/.test(t)) return Target
  return Layers
}

const isArrowChain = (text?: string) => !!text && text.split('→').length >= 3
const isSequentialHeading = (h: string) => /^(from |how |the runtime control path)/i.test(h)

export default function ContentPage({ url }: { url: string }) {
  if (!COMPLETED_CONTENT_PAGES.has(url)) {
    return <ContinuedContentPage url={url} />
  }
  const page = find(url)
  if (!page) notFound()
  const [primary, secondary] = page.cta
  const blocks = page.blocks as { h?: string; p?: string; label?: string }[]
  const first = blocks.findIndex(b => b.h)
  const intro = blocks.slice(0, first)
  const sections: { h: string; items: typeof blocks }[] = []
  blocks.slice(first).forEach(b => b.h ? sections.push({ h: b.h, items: [] }) : sections.at(-1)!.items.push(b))
  const split = (b: (typeof blocks)[number]) => b.label ? b.p!.match(/^(.{1,60}?)(?::| —)\s(.*)$/) : null
  const plain = (x: (typeof sections)[number]) => x.items.filter(split).length < 2
  const last = sections.pop()!
  const rows: (typeof sections)[] = []
  sections.forEach(x => {
    const prev = rows.at(-1)
    if (prev && prev.length === 1 && plain(prev[0]) && plain(x) && !prev[0].items.some(b => isArrowChain(b.p)) && !x.items.some(b => isArrowChain(b.p))) prev.push(x)
    else rows.push([x])
  })

  const voiceSteps = url === '/platform/icarus-voice'
    ? (sections[0]?.items.map(b => split(b)?.[1]).filter((s): s is string => !!s) ?? [])
    : []

  const block = (x: typeof last, isPaired = false, showVoiceVisual = false) => {
    const HeadingIcon = pickIcon(x.h)
    const isPlain = plain(x)
    const cardItems = x.items.map(split).filter((m): m is RegExpMatchArray => !!m)
    const numbered = isSequentialHeading(x.h)

    if (x.h === 'Designed for how enterprises work') {
      return (
        <div className="cp-block" key={x.h} id={anchors[x.h]}>
          <h2>{x.h}</h2>
          <div className="cp-duo">
            <div className="cp-duo-item">
              <span className="cp-duo-icon" aria-hidden="true">
                <Layers size={22} strokeWidth={1.75} />
              </span>
              <p className="cp-duo-copy">
                <strong>Start with a single controlled use case,</strong>{' '}
                <span>then extend it across related workflows.</span>
              </p>
            </div>
            <span className="cp-duo-div" aria-hidden="true" />
            <div className="cp-duo-item">
              <span className="cp-duo-icon" aria-hidden="true">
                <Share2 size={22} strokeWidth={1.75} />
              </span>
              <p className="cp-duo-copy">
                <strong>Connect to existing applications</strong>{' '}
                <span>
                  through supported integrations and choose an appropriate deployment architecture
                  for your data and infrastructure requirements.
                </span>
              </p>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className={`cp-block${isPaired ? ' cp-block-pair' : ''}`} key={x.h} id={anchors[x.h]}>
        {isPaired && (
          <div className="cp-sec-icon" aria-hidden="true">
            <HeadingIcon size={20} strokeWidth={1.8} />
          </div>
        )}
        {!(url === '/platform/runtime-governance' && (x.h === 'Governance at multiple levels' || x.h === 'The runtime control path')) && <h2>{x.h}</h2>}
        {showVoiceVisual && voiceSteps.length > 0 && <VoiceVisual steps={voiceSteps} />}
        {showVoiceVisual && url !== '/platform/icarus-voice' && <PageVisual url={url} />}
        {url === '/platform/agent-os' && x.h === 'From individual agents to enterprise systems' ? (
          <AgentLifecycleCycle />
        ) : url === '/platform/ops-workbench' && x.h === 'Bring operational context together' ? (
          <OpsWorkflowTimeline />
        ) : url === '/platform/icarus' && x.h === 'How ICARUS is built' ? (
          <IcarusOverview />
        ) : url === '/platform/orchestration' && x.h === 'Design the flow of work' ? (
          <OrchestrationDarkGrid />
        ) : url === '/platform/runtime-governance' && x.h === 'The runtime control path' ? (
          <RuntimeControlPath />
        ) : url === '/platform/runtime-governance' && x.h === 'Governance at multiple levels' ? (
          <div className="grp-list">
            {x.items.map((b, i) => {
              const m = split(b)
              if (!m) return null
              const rowIcons = [ShieldCheck, Box, Zap, Layers]
              const RowIcon = rowIcons[i % rowIcons.length]
              return (
                <div key={m[1]} className="grp-row">
                  <div className="grp-head">
                    <span className="grp-icon" aria-hidden="true">
                      <RowIcon size={18} strokeWidth={1.85} />
                    </span>
                    <h3 className="grp-title">{m[1]}</h3>
                  </div>
                  <span className="grp-divider" aria-hidden="true" />
                  <div className="grp-desc">
                    <BulletText text={m[2]} />
                  </div>
                  <svg
                    className="grp-arcs"
                    viewBox="0 0 140 80"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="136" cy="84" r="46" stroke="currentColor" strokeWidth="1" />
                    <circle cx="136" cy="84" r="70" stroke="currentColor" strokeWidth="1" />
                    <circle cx="136" cy="84" r="94" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </div>
              )
            })}
          </div>
        ) : (
        <div className={isPlain ? 'cp-text' : `cp-cards cp-cards-v2${cardItems.length === 4 ? ' cp-grid-2' : ''}`}>
          {x.items.map((b, i) => {
            const m = split(b)
            if (m) {
              const CardIcon = pickIcon(`${m[1]} ${m[2]}`)
              return (
                <div key={i} className="cp-vcard">
                  <div className="cp-vcard-top">
                    <span className="cp-vcard-icon" aria-hidden="true">
                      <CardIcon size={18} strokeWidth={1.8} />
                    </span>
                    {numbered && <span className="cp-vcard-num">0{i + 1}</span>}
                  </div>
                  <h3>{m[1]}</h3>
                  <BulletText text={m[2]} />
                </div>
              )
            }
            if (isArrowChain(b.p)) {
              const raw = b.p!.trim()
              const parts = raw.split('→').map(s => s.trim()).filter(Boolean)
              const lastPart = parts[parts.length - 1] ?? ''
              const trailingIdx = lastPart.indexOf('. ')
              const trailing = trailingIdx >= 0 ? lastPart.slice(trailingIdx + 2).trim() : ''
              parts[parts.length - 1] = (trailingIdx >= 0 ? lastPart.slice(0, trailingIdx) : lastPart).replace(/\.$/, '').trim()
              return (
                <div key={i} className="cp-flow-wrap">
                  <ol className="cp-flow">
                    {parts.map((step, idx) => (
                      <li key={idx} className="cp-flow-step">
                        <span className="cp-flow-num">0{idx + 1}</span>
                        <span className="cp-flow-text">{step}</span>
                        {idx < parts.length - 1 && (
                          <span className="cp-flow-arrow" aria-hidden="true">
                            <ArrowRight size={14} strokeWidth={2} />
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                  {trailing && <p className="cp-flow-note">{trailing}</p>}
                </div>
              )
            }
            return <BulletText key={i} text={b.p} />
          })}
        </div>
        )}
      </div>
    )
  }

  const sectionKey = url.split('/')[1]
  const sectionLabel: Record<string, string> = { platform: 'Platform', solutions: 'Solutions', consulting: 'Consulting' }
  const eyebrow = sectionLabel[sectionKey] ?? 'Nuroen'
  const parentMap: Record<string, { href: string; label: string }> = {
    platform: { href: '/platform', label: 'Back to Platform' },
    solutions: { href: '/solutions', label: 'Back to Solutions' },
    consulting: { href: '/consulting', label: 'Back to Consulting' },
  }
  const parent = parentMap[sectionKey] ?? { href: '/', label: 'Back to Home' }

  return (
    <>
      <section className="phero">
        <div className="wrap">
          <HeroSignature title={page.title} eyebrow={eyebrow} backHref={parent.href} backLabel={parent.label} />
          <div className="hs-body">
            <p className="cp-intro cp-intro-head">{page.head}</p>
            {intro.map((b, i) => (
              <p key={i} className="cp-intro">{b.p}</p>
            ))}
            <div className="cp-ctas">
              <Link className="btn solid" href="/contact">{primary}</Link>
              {secondary && <Link className="btn ghost" href={href(secondary)}>{secondary}</Link>}
            </div>
          </div>
        </div>
      </section>
      {rows.map((row, rowIdx) => (
        <section
          className={`cp-sec${
            url === '/platform/runtime-governance' && row[0].h === 'Governance at multiple levels'
              ? ' glv-sec'
              : url === '/platform/runtime-governance' && row[0].h === 'The runtime control path'
                ? ' rcpg-sec'
                : url === '/platform/runtime-governance' && row[0].h === 'Governance in practice: governed credit origination'
                  ? ' cof-sec'
                  : ''
          }`}
          key={row[0].h}
        >
          {url === '/platform/runtime-governance' && row[0].h === 'Governance in practice: governed credit origination' ? (
            <div className="wrap">
              <CreditOriginationFlow />
            </div>
          ) : url === '/platform/ops-workbench' && row[0].h === 'Where it fits' ? (
            <div className="wrap">
              <OpsAccountabilityTimelines />
            </div>
          ) : url === '/platform/icarus' && row[0].h === 'Model intelligence, orchestration and governance' ? (
            <div className="wrap">
              <ModelGovernanceSplit />
            </div>
          ) : url === '/platform/orchestration' && row[0].h === 'Example: a lending workflow' ? (
            <div className="wrap">
              <OrchestrationCloserLook />
            </div>
          ) : url === '/platform/icarus-voice' && row[0].h === 'From conversation to execution' ? (
            <div className="wrap">
              <IcarusVoiceWorkflow />
            </div>
          ) : url === '/platform/icarus-voice' && row[0].h === 'Where voice creates value' ? (
            <div className="wrap">
              <IcarusVoiceCapabilities />
            </div>
          ) : (
            <div className={`wrap${row.length > 1 ? ' cp-pair' : ''}`}>{row.map((x, colIdx) => block(x, row.length > 1, rowIdx === 0 && colIdx === 0))}</div>
          )}
        </section>
      ))}
      <section className="cp-end"><div className="wrap"><div className="cp-box">
        {block(last)}
        <div className="cp-ctas">
          <Link className="btn solid" href="/contact">{primary}</Link>
          {secondary && <Link className="btn ghost" href={href(secondary)}>{secondary}</Link>}
        </div>
        <nav aria-label="Related pages"><ul className="cp-rel">{page.rel.map(r => <li key={r}><Link href={href(r)}>{r}</Link></li>)}</ul></nav>
      </div></div></section>
    </>
  )
}
