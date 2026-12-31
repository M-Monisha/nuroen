import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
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
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Workflow,
} from 'lucide-react'
import type { ComponentType } from 'react'
import pages from '@/data/content.json'
import VoiceVisual from '@/components/VoiceVisual'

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

    return (
      <div className={`cp-block${isPaired ? ' cp-block-pair' : ''}`} key={x.h} id={anchors[x.h]}>
        {isPaired && (
          <div className="cp-sec-icon" aria-hidden="true">
            <HeadingIcon size={20} strokeWidth={1.8} />
          </div>
        )}
        <h2>{x.h}</h2>
        {showVoiceVisual && voiceSteps.length > 0 && <VoiceVisual steps={voiceSteps} />}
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
                  <p>{m[2]}</p>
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
            return <p key={i}>{b.p}</p>
          })}
        </div>
      </div>
    )
  }

  return (
    <>
      <section className="phero"><div className="wrap">
        <p className="lbl">{page.title}</p>
        <h1 className="cp-h1">{page.head}</h1>
        {intro.map((b, i) => <p key={i} className="cp-intro">{b.p}</p>)}
        <div className="cp-ctas">
          <Link className="btn solid" href="/contact">{primary}</Link>
          {secondary && <Link className="btn ghost" href={href(secondary)}>{secondary}</Link>}
        </div>
      </div></section>
      {rows.map((row, rowIdx) => (
        <section className="cp-sec" key={row[0].h}><div className={`wrap${row.length > 1 ? ' cp-pair' : ''}`}>{row.map(x => block(x, row.length > 1, rowIdx === 0 && url === '/platform/icarus-voice'))}</div></section>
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
