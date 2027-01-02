import Link from 'next/link'
import { notFound } from 'next/navigation'
import pages from '@/data/content.json'
import HeroSignature from '@/components/HeroSignature'
import BulletText from '@/components/BulletText'
import {
  CsMobileProvider,
  EdBand,
  EdCardBoard,
  EdComparisonTable,
  EdDualTimelines,
  EdEyebrow,
  EdFlowTimeline,
  EdMatrixSplit,
  EdPillRows,
  EdSplitTimeline,
  EdStatementSplit,
  type EdTone,
} from '@/components/EditorialSections'
import {
  CsAlternatingSplits,
  CsBentoBox,
  CsChecklistPanel,
  CsChoicePanel,
  CsCompactMatrix,
  CsConnectedPair,
  CsEditorialLedger,
  CsFeaturedDomains,
  CsFeaturedSplit,
  CsPageEnd,
  CsPairedLanes,
  CsPhasedProcess,
  CsProcessStrip,
  CsQuadBox,
  CsStatementBand,
  CsSteppedModels,
  CsSwitchCompare,
  CsValueChain,
  type CsEndVariant,
  type CsPhase,
} from '@/components/CsLayouts'

const norm = (s: string) => s.replace(/^Explore /, '').toLowerCase()
const overview: Record<string, string> = { solutions: '/solutions', platform: '/platform', consulting: '/consulting' }
const href = (name: string) =>
  overview[norm(name)] ??
  pages.find(p => norm(p.title).replace('nuroen ', '') === norm(name))?.url ??
  '/contact'

const anchors: Record<string, string> = {
  'Lending & credit': 'lending-credit',
  'Cards & payments': 'cards-payments',
  Underwriting: 'underwriting',
  Claims: 'claims',
  'Clinic operations': 'clinic-operations',
  'Claims, TPA & revenue': 'claims-tpa-revenue',
  'C-parts & replenishment': 'c-parts-replenishment',
  'Lot traceability': 'lot-traceability',
}

type Block = { h?: string; p?: string; label?: string }
type Section = { h: string; items: Block[] }

const splitLabeled = (b: Block) => (b.label ? b.p!.match(/^(.{1,60}?)(?::| —)\s(.*)$/) : null)
const isArrowChain = (text?: string) => !!text && text.split('→').length >= 3

function splitSentences(text: string): string[] {
  const raw = text
    .split(/(?<=[.!?])\s+(?=[A-Z])/)
    .map(s => s.trim())
    .filter(Boolean)
  return raw.length > 0 ? raw : [text]
}

function parseArrowChain(text: string): { steps: { title: string; body?: string }[]; note?: string } {
  const parts = text
    .split('→')
    .map(s => s.trim())
    .filter(Boolean)
  const last = parts[parts.length - 1] ?? ''
  const trailingIdx = last.indexOf('. ')
  const note = trailingIdx >= 0 ? last.slice(trailingIdx + 2).trim() : undefined
  parts[parts.length - 1] = (trailingIdx >= 0 ? last.slice(0, trailingIdx) : last).replace(/\.$/, '').trim()
  return {
    steps: parts.map(p => ({ title: p })),
    note,
  }
}

function nextTone(prev: EdTone, preferred: EdTone): EdTone {
  if (prev !== preferred) return preferred
  if (prev === 'cream') return 'stone'
  if (prev === 'stone') return 'dark'
  return 'cream'
}

function splitMetricItems(raw: string): string[] {
  const cleaned = raw.replace(/\.$/, '').trim()
  if (!cleaned) return []
  const parts = cleaned
    .split(/,\s+|\s+and\s+(?=[^,]+$)/i)
    .map(s => s.trim())
    .filter(Boolean)
    .map(s => s.charAt(0).toUpperCase() + s.slice(1))
  return parts.length >= 2 && parts.length <= 6 ? parts : [cleaned]
}

function groupIntoPhases(
  steps: { title: string; body?: string }[],
  specs: { label: string; count: number }[]
): CsPhase[] {
  const phases: CsPhase[] = []
  let i = 0
  for (const s of specs) {
    const slice = steps.slice(i, i + s.count)
    if (slice.length) phases.push({ label: s.label, steps: slice })
    i += s.count
  }
  if (i < steps.length) {
    if (phases.length) phases[phases.length - 1].steps.push(...steps.slice(i))
    else phases.push({ label: 'Process', steps: steps.slice(i) })
  }
  return phases
}

const PHASE_SPECS: Record<string, { label: string; count: number }[]> = {
  '/consulting/strategic-product-development': [
    { label: 'Discovery', count: 2 },
    { label: 'Feasibility', count: 2 },
    { label: 'Build & Validation', count: 2 },
  ],
  '/solutions/it-and-infrastructure-operations': [
    { label: 'Detect', count: 2 },
    { label: 'Assess & Authorize', count: 3 },
    { label: 'Execute & Verify', count: 2 },
  ],
  '/solutions/document-and-knowledge-intelligence': [
    { label: 'Source', count: 2 },
    { label: 'Structure', count: 2 },
    { label: 'Decision', count: 2 },
  ],
  '/solutions/risk-and-compliance-operations': [
    { label: 'Evidence', count: 2 },
    { label: 'Review', count: 2 },
    { label: 'Remediation', count: 2 },
    { label: 'Retention', count: 1 },
  ],
}

const DOMAIN_LABELS: Record<string, string[]> = {
  '/consulting/solution-architecture-and-workflow-design': ['Featured', 'Architecture', 'Controls', 'Blueprint'],
  '/solutions/it-and-infrastructure-operations': ['Primary domain', 'Cloud & infra', 'Changes', 'Reliability'],
  '/solutions/business-process-orchestration': ['Featured orchestration', 'Finance', 'Casework', 'Approvals'],
  '/solutions/customer-and-service-operations': ['Featured journey', 'Intake', 'Resolution', 'Follow-through'],
  '/solutions/risk-and-compliance-operations': ['Primary control', 'Policy', 'Assessment', 'Remediation'],
}

const END_VARIANTS: Record<string, { variant: CsEndVariant; singlePrimary?: boolean; relLimit?: number }> = {
  '/consulting/solution-architecture-and-workflow-design': { variant: 'light-panel', relLimit: 2 },
  '/consulting/multi-agent-system-design': { variant: 'compact-dark' },
  '/consulting/enterprise-integration': { variant: 'light-callout' },
  '/consulting/poc-to-production': { variant: 'combined' },
  '/consulting/deployment-and-rollout': { variant: 'light-callout' },
  '/consulting/strategic-product-development': { variant: 'combined' },
  '/consulting/engagement-models': { variant: 'combined' },
  '/solutions/banking-and-payments': { variant: 'scorecard' },
  '/solutions/insurance': { variant: 'light-panel' },
  '/solutions/healthcare': { variant: 'compact-dark' },
  '/solutions/manufacturing': { variant: 'compact-dark' },
  '/solutions/it-and-infrastructure-operations': { variant: 'scorecard', singlePrimary: true },
  '/solutions/business-process-orchestration': { variant: 'scorecard' },
  '/solutions/document-and-knowledge-intelligence': { variant: 'light-panel' },
  '/solutions/customer-and-service-operations': { variant: 'compact-dark' },
  '/solutions/risk-and-compliance-operations': { variant: 'combined' },
  '/solutions/supply-chain-and-procurement': { variant: 'scorecard' },
  '/solutions/getting-started': { variant: 'combined' },
}

const SECTION_EYEBROW: Record<string, string> = {
  platform: 'Platform Capability',
  solutions: 'Solution Architecture',
  consulting: 'Consulting Service',
}

const INDUSTRY_HUBS = new Set([
  '/solutions/banking-and-payments',
  '/solutions/insurance',
  '/solutions/healthcare',
  '/solutions/manufacturing',
])

const DARK_FIRST_ROUTES = new Set([
  '/platform/trust-and-security',
  '/solutions/it-and-infrastructure-operations',
  '/solutions/risk-and-compliance-operations',
  '/consulting/multi-agent-system-design',
  '/consulting/deployment-and-rollout',
])

type CsPrimaryStyle = 'bento' | 'quad' | 'featured' | 'ledger' | 'process'
type CsFlowStyle = 'process' | 'flow'
type CsProseStyle = 'split' | 'statement' | 'manifesto' | 'ledger'

const ROUTE_VARIETY: Record<
  string,
  {
    industry?: 'dual' | 'alternating'
    primary?: CsPrimaryStyle
    flow?: CsFlowStyle
    prose?: CsProseStyle
  }
> = {
  // 4 Industry Hubs — alternate dual timelines vs alternating monolith splits
  '/solutions/banking-and-payments': { industry: 'dual', flow: 'process', prose: 'statement' },
  '/solutions/insurance': { industry: 'alternating', flow: 'flow', prose: 'ledger' },
  '/solutions/healthcare': { industry: 'dual', flow: 'process', prose: 'split' },
  '/solutions/manufacturing': { industry: 'alternating', flow: 'flow', prose: 'manifesto' },
  // 6 Cross-Industry Horizontal Solutions — every sibling has distinct rhythm
  '/solutions/it-and-infrastructure-operations': { primary: 'bento', flow: 'process', prose: 'split' },
  '/solutions/business-process-orchestration': { primary: 'quad', flow: 'flow', prose: 'ledger' },
  '/solutions/document-and-knowledge-intelligence': { primary: 'featured', flow: 'process', prose: 'manifesto' },
  '/solutions/customer-and-service-operations': { primary: 'ledger', flow: 'process', prose: 'split' },
  '/solutions/risk-and-compliance-operations': { primary: 'bento', flow: 'flow', prose: 'manifesto' },
  '/solutions/supply-chain-and-procurement': { primary: 'quad', flow: 'process', prose: 'split' },
  '/solutions/getting-started': { primary: 'process', prose: 'ledger' },
  // 7 Consulting Subpages — differentiated Box, Bento, Featured Split, Ledger & Stepped Panels
  '/consulting/solution-architecture-and-workflow-design': { primary: 'bento', prose: 'split' },
  '/consulting/multi-agent-system-design': { primary: 'quad', flow: 'process', prose: 'split' },
  '/consulting/enterprise-integration': { primary: 'featured', flow: 'flow', prose: 'ledger' },
  '/consulting/poc-to-production': { primary: 'process', prose: 'ledger' },
  '/consulting/deployment-and-rollout': { primary: 'bento', flow: 'process', prose: 'split' },
  '/consulting/strategic-product-development': { primary: 'featured', flow: 'process', prose: 'manifesto' },
}

export default function ContinuedContentPage({ url }: { url: string }) {
  const page = pages.find(p => p.url === url)
  if (!page) notFound()

  const [primary, secondary] = page.cta
  const blocks = page.blocks as Block[]
  const first = blocks.findIndex(b => b.h)
  const intro = blocks.slice(0, first)
  const sections: Section[] = []
  blocks
    .slice(first)
    .forEach(b => (b.h ? sections.push({ h: b.h, items: [] }) : sections.at(-1)!.items.push(b)))

  const last = sections.pop()!
  const sectionKey = url.split('/')[1]
  const eyebrowBase = SECTION_EYEBROW[sectionKey] ?? 'Nuroen'
  const sectionLabel: Record<string, string> = { platform: 'Platform', solutions: 'Solutions', consulting: 'Consulting' }
  const heroEyebrow = sectionLabel[sectionKey] ?? 'Nuroen'
  const parentMap: Record<string, { href: string; label: string }> = {
    platform: { href: '/platform', label: 'Back to Platform' },
    solutions: { href: '/solutions', label: 'Back to Solutions' },
    consulting: { href: '/consulting', label: 'Back to Consulting' },
  }
  const parent = parentMap[sectionKey] ?? { href: '/', label: 'Back to Home' }

  // ── Render tailored section sequence per page archetype ───────────────────
  let prevTone: EdTone = 'dark' // hero (.phero) is dark, so first body band starts light
  const pickTone = (wanted: EdTone): EdTone => {
    const t = nextTone(prevTone, wanted)
    prevTone = t
    return t
  }

  const renderedSections: React.ReactNode[] = []
  let extraEndHeading: string | undefined
  let extraEndPoints: string[] | undefined
  let endMetrics: string[] | undefined

  // Special archetype A: 4 Industry Hubs (tailored per audit recommendations)
  const routePlan = ROUTE_VARIETY[url]
  const isCsPage = sectionKey === 'consulting' || sectionKey === 'solutions'
  if (INDUSTRY_HUBS.has(url) && sections.length >= 2) {
    const [wf1, wf2, ...rest] = sections
    const hubCols = [
      {
        id: anchors[wf1.h],
        title: wf1.h,
        label: 'Lifecycle 01',
        tag: 'Lifecycle 01',
        points: wf1.items.flatMap(b => splitSentences(b.p ?? '')),
      },
      {
        id: anchors[wf2.h],
        title: wf2.h,
        label: 'Lifecycle 02',
        tag: 'Lifecycle 02',
        points: wf2.items.flatMap(b => splitSentences(b.p ?? '')),
      },
    ]
    if (url === '/solutions/insurance') {
      renderedSections.push(
        <CsSwitchCompare
          key="ins-compare"
          eyebrow={`${page.title} Lifecycles`}
          heading="Core business workflows"
          summaryBadge="Compare underwriting & claims"
          tone={pickTone('cream')}
          columns={hubCols}
        />
      )
    } else if (url === '/solutions/manufacturing') {
      renderedSections.push(
        <CsConnectedPair
          key="mfg-connected"
          eyebrow={`${page.title} Lifecycles`}
          heading="Core business workflows"
          bridgeLabel="Material to quality"
          tone={pickTone('cream')}
          left={{ id: hubCols[0].id, title: hubCols[0].title, points: hubCols[0].points }}
          right={{ id: hubCols[1].id, title: hubCols[1].title, points: hubCols[1].points }}
        />
      )
    } else if (routePlan?.industry === 'alternating') {
      renderedSections.push(
        <CsAlternatingSplits
          key="industry-alt"
          eyebrow={`${page.title} Lifecycles`}
          heading="Core business workflows"
          tone={pickTone('cream')}
          items={hubCols}
        />
      )
    } else {
      renderedSections.push(
        <EdDualTimelines
          key="industry-dual"
          eyebrow={`${page.title} Lifecycles`}
          heading="Core business workflows"
          tone={pickTone('cream')}
          columns={hubCols}
        />
      )
    }
    rest.forEach((sec, idx) => {
      const arrowItem = sec.items.find(b => isArrowChain(b.p))
      if (arrowItem) {
        const parsed = parseArrowChain(arrowItem.p!)
        renderedSections.push(
          routePlan?.flow === 'process' ? (
            <CsProcessStrip
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="Architecture Flow"
              heading={sec.h}
              steps={parsed.steps}
              note={parsed.note}
              tone={pickTone('dark')}
            />
          ) : (
            <EdFlowTimeline
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="Architecture Flow"
              heading={sec.h}
              steps={parsed.steps}
              note={parsed.note}
              tone={pickTone('dark')}
            />
          )
        )
      } else {
        const pts = sec.items.flatMap(b => splitSentences(b.p ?? ''))
        // Banking: move Outcomes to measure into compact scorecard inside closing panel
        if (url === '/solutions/banking-and-payments' && /outcomes/i.test(sec.h)) {
          endMetrics = splitMetricItems(sec.items.map(b => b.p ?? '').join(' '))
          return
        }
        // Insurance: fold Extend across product lines into closing panel
        if (url === '/solutions/insurance' && /extend across/i.test(sec.h)) {
          extraEndHeading = sec.h
          extraEndPoints = pts
          return
        }
        if (url === '/solutions/manufacturing' && /production context/i.test(sec.h)) {
          renderedSections.push(
            <CsChecklistPanel
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="Production Context"
              heading={sec.h}
              items={pts}
              tone={pickTone('stone')}
            />
          )
        } else if (routePlan?.prose === 'ledger' && idx === 0 && pts.length >= 2) {
          renderedSections.push(
            <CsEditorialLedger
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="Execution & Control"
              heading={sec.h}
              tone={pickTone('stone')}
              items={pts.map(body => ({ title: '', body }))}
            />
          )
        } else if (pts.length >= 3) {
          renderedSections.push(
            <EdSplitTimeline
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow={idx % 2 === 0 ? 'Execution & Control' : 'Outcomes'}
              heading={sec.h}
              points={pts.map(body => ({ body }))}
              tone={pickTone(idx % 2 === 0 ? 'stone' : 'cream')}
            />
          )
        } else {
          renderedSections.push(
            <EdStatementSplit
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow={idx % 2 === 0 ? 'Measures' : 'Architecture'}
              heading={sec.h}
              paragraphs={sec.items.map(b => b.p ?? '').filter(Boolean)}
              tone={pickTone(idx % 2 === 0 ? 'stone' : 'cream')}
            />
          )
        }
      }
    })
  } else if (url === '/consulting/engagement-models' && sections.length >= 4) {
    // Special archetype B: Engagement Models — 3-tone stepped panels + compact side-by-side matrix + combined close
    const modelSecs = sections.slice(0, 3)
    const independent = sections[3]
    renderedSections.push(
      <CsSteppedModels
        key="em-stepped"
        eyebrow="Engagement Models"
        heading="Three ways to engage Nuroen"
        subtitle="Select the level of implementation ownership and collaboration that fits your internal team."
        tone={pickTone('cream')}
        items={modelSecs.map((m, i) => ({
          eyebrow: `Model 0${i + 1}`,
          title: m.h,
          body: m.items.map(x => x.p ?? '').join(' '),
        }))}
      />
    )
    renderedSections.push(
      <CsCompactMatrix
        key="em-matrix"
        eyebrow="Model Comparison"
        heading="Ownership & collaboration at a glance"
        subtitle="Commercial terms and responsibilities are agreed separately per engagement."
        tone={pickTone('stone')}
        headers={['Dimension', 'Advisory', 'Co-build', 'Delivered']}
        rows={[
          ['Implementation ownership', 'Your team', 'Shared scope', 'Nuroen-led'],
          ['Architecture & governance', 'Guidance & review', 'Co-designed', 'Designed to spec'],
          ['Engineering collaboration', 'Advisory checkpoints', 'Side-by-side build', 'Stakeholder syncs'],
          ['Handover & operations', 'Internal from day one', 'Planned handover', 'Per engagement scope'],
        ]}
      />
    )
    if (independent) {
      extraEndHeading = independent.h
      extraEndPoints = independent.items.flatMap(b => splitSentences(b.p ?? ''))
    }
  } else if (url === '/consulting/deployment-and-rollout' && sections.length >= 3) {
    // Paired Readiness Checks + Staged Rollout lanes
    const [prep, rollout, ...rest] = sections
    const prepItems = prep.items.map(splitLabeled).filter((m): m is RegExpMatchArray => !!m).map(m => ({ title: m[1], body: m[2] }))
    const arrowItem = rollout.items.find(b => isArrowChain(b.p))
    const parsedRollout = arrowItem ? parseArrowChain(arrowItem.p!) : { steps: [], note: undefined }
    renderedSections.push(
      <CsPairedLanes
        key="deploy-paired"
        eyebrow="Deployment & Rollout"
        heading={`${prep.h} & ${rollout.h.toLowerCase()}`}
        leftTitle={prep.h}
        leftItems={prepItems}
        rightTitle={rollout.h}
        rightSteps={parsedRollout.steps}
        note={parsedRollout.note}
        tone={pickTone('cream')}
      />
    )
    rest.forEach(sec => {
      const pts = sec.items.flatMap(b => splitSentences(b.p ?? ''))
      renderedSections.push(
        <EdSplitTimeline
          key={sec.h}
          eyebrow="Deliverables & Outcomes"
          heading={sec.h}
          points={pts.map(body => ({ body }))}
          tone={pickTone('stone')}
        />
      )
    })
  } else if (url === '/consulting/multi-agent-system-design' && sections.length >= 3) {
    // Promote Illustrative architecture nearer the top before role/authority quad matrix
    const [caps, arch, ...rest] = sections
    const arrowItem = arch.items.find(b => isArrowChain(b.p))
    if (arrowItem) {
      const parsed = parseArrowChain(arrowItem.p!)
      renderedSections.push(
        <CsProcessStrip
          key="masd-arch"
          eyebrow="Illustrative Architecture"
          heading={arch.h}
          steps={parsed.steps}
          note={parsed.note}
          tone={pickTone('cream')}
        />
      )
    }
    const capItems = caps.items.map(splitLabeled).filter((m): m is RegExpMatchArray => !!m).map(m => ({ title: m[1], body: m[2] }))
    renderedSections.push(
      <CsQuadBox
        key="masd-quad"
        eyebrow="Role & Authority Matrix"
        heading={caps.h}
        items={capItems}
        tone={pickTone('dark')}
      />
    )
    rest.forEach(sec => {
      const pts = sec.items.flatMap(b => splitSentences(b.p ?? ''))
      renderedSections.push(
        <EdSplitTimeline
          key={sec.h}
          eyebrow="Deliverables"
          heading={sec.h}
          points={pts.map(body => ({ body }))}
          tone={pickTone('stone')}
        />
      )
    })
  } else if (url === '/solutions/getting-started' && sections.length >= 3) {
    // Preserve 4-step timeline + combine Choose your starting point & Solution accelerators
    const [stepsSec, chooseSec, accelSec] = sections
    const stepItems = stepsSec.items.map(splitLabeled).filter((m): m is RegExpMatchArray => !!m).map(m => ({ title: m[1], body: m[2] }))
    renderedSections.push(
      <CsProcessStrip
        key="gs-steps"
        eyebrow="Getting Started Path"
        heading={stepsSec.h}
        steps={stepItems}
        tone={pickTone('cream')}
      />
    )
    renderedSections.push(
      <CsChoicePanel
        key="gs-choice"
        eyebrow="Starting Options"
        heading={chooseSec.h}
        routes={chooseSec.items.flatMap(b => splitSentences(b.p ?? ''))}
        noteHeading={accelSec.h}
        notePoints={accelSec.items.flatMap(b => splitSentences(b.p ?? ''))}
        tone={pickTone('stone')}
      />
    )
  } else {
    // Standard rich archetype: tailored per-page Consulting/Solutions layouts (Platform untouched!)
    sections.forEach((sec, idx) => {
      const labeled = sec.items.map(splitLabeled).filter((m): m is RegExpMatchArray => !!m)
      const arrowItem = sec.items.find(b => isArrowChain(b.p))
      const plainTexts = sec.items.filter(b => !isArrowChain(b.p) && !splitLabeled(b)).map(b => b.p ?? '').filter(Boolean)

      // Combine deliverables with closing panel on Solution architecture & POC to production
      if (
        (url === '/consulting/solution-architecture-and-workflow-design' ||
          url === '/consulting/poc-to-production') &&
        /what the engagement can deliver/i.test(sec.h)
      ) {
        extraEndHeading = sec.h
        extraEndPoints = plainTexts.flatMap(t => splitSentences(t))
        return
      }
      // Combine Governance panel with closing next step on Risk & Compliance
      if (url === '/solutions/risk-and-compliance-operations' && /governance is part/i.test(sec.h)) {
        extraEndHeading = sec.h
        extraEndPoints = plainTexts.flatMap(t => splitSentences(t))
        return
      }

      if (labeled.length >= 2) {
        const edItems = labeled.map(m => ({ title: m[1], body: m[2] }))
        if (isCsPage && idx === 0) {
          if (url === '/solutions/supply-chain-and-procurement') {
            renderedSections.push(
              <CsValueChain
                key={sec.h}
                eyebrow="Value Chain"
                heading={sec.h}
                stages={['Sourcing', 'Purchasing', 'Inventory', 'Fulfilment']}
                items={edItems}
                tone={pickTone('cream')}
              />
            )
            return
          }
          if (DOMAIN_LABELS[url]) {
            renderedSections.push(
              <CsFeaturedDomains
                key={sec.h}
                eyebrow={eyebrowBase}
                heading={sec.h}
                items={edItems}
                domainLabels={DOMAIN_LABELS[url]}
                tone={pickTone('cream')}
              />
            )
            return
          }
          if (url === '/consulting/enterprise-integration') {
            renderedSections.push(
              <CsFeaturedSplit
                key={sec.h}
                eyebrow={eyebrowBase}
                heading={sec.h}
                items={edItems}
                showIndexBar
                featureLabel="Interface step"
                tone={pickTone('cream')}
              />
            )
            return
          }
          const style = routePlan?.primary
          const startTone: EdTone = DARK_FIRST_ROUTES.has(url) && style === 'quad' ? 'dark' : 'cream'
          if (style === 'bento') {
            renderedSections.push(
              <CsBentoBox key={sec.h} id={anchors[sec.h]} eyebrow={eyebrowBase} heading={sec.h} items={edItems} tone={pickTone('cream')} />
            )
            return
          }
          if (style === 'quad') {
            renderedSections.push(
              <CsQuadBox key={sec.h} id={anchors[sec.h]} eyebrow={eyebrowBase} heading={sec.h} items={edItems} tone={pickTone(startTone)} />
            )
            return
          }
          if (style === 'featured') {
            renderedSections.push(
              <CsFeaturedSplit key={sec.h} id={anchors[sec.h]} eyebrow={eyebrowBase} heading={sec.h} items={edItems} tone={pickTone('cream')} />
            )
            return
          }
          if (style === 'ledger') {
            renderedSections.push(
              <CsEditorialLedger key={sec.h} id={anchors[sec.h]} eyebrow={eyebrowBase} heading={sec.h} items={edItems} tone={pickTone('cream')} />
            )
            return
          }
          if (style === 'process') {
            renderedSections.push(
              <CsProcessStrip key={sec.h} id={anchors[sec.h]} eyebrow="Validation Stages" heading={sec.h} steps={edItems} tone={pickTone('cream')} />
            )
            return
          }
        }
        // Platform fallback untouched
        if (url === '/platform/deploy-and-sovereignty' && idx === 0) {
          renderedSections.push(
            <EdCardBoard key={sec.h} id={anchors[sec.h]} eyebrow="Deployment Boundaries" heading={sec.h} cols={4} items={edItems} tone={pickTone('cream')} />
          )
        } else if (url === '/platform/integrations' && idx === 0) {
          renderedSections.push(
            <EdPillRows key={sec.h} id={anchors[sec.h]} eyebrow={eyebrowBase} heading={sec.h} items={edItems} tone={pickTone('stone')} />
          )
        } else if (DARK_FIRST_ROUTES.has(url) && idx === 0) {
          renderedSections.push(
            <EdMatrixSplit key={sec.h} id={anchors[sec.h]} eyebrow={eyebrowBase} heading={sec.h} items={edItems} tone={pickTone('cream')} />
          )
        } else {
          renderedSections.push(
            <EdCardBoard key={sec.h} id={anchors[sec.h]} eyebrow={eyebrowBase} heading={sec.h} cols={edItems.length === 4 ? 2 : 3} items={edItems} tone={pickTone('cream')} />
          )
        }
        return
      }

      if (arrowItem) {
        const parsed = parseArrowChain(arrowItem.p!)
        const wanted: EdTone = prevTone === 'dark' ? 'cream' : idx === 1 ? 'dark' : 'stone'
        if (isCsPage && PHASE_SPECS[url]) {
          renderedSections.push(
            <CsPhasedProcess
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="Phased Process"
              heading={sec.h}
              subtitle={plainTexts.join(' ') || undefined}
              phases={groupIntoPhases(parsed.steps, PHASE_SPECS[url])}
              note={parsed.note}
              tone={pickTone(wanted)}
            />
          )
          return
        }
        if (isCsPage && routePlan?.flow === 'process') {
          renderedSections.push(
            <CsProcessStrip
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="End-to-End Flow"
              heading={sec.h}
              subtitle={plainTexts.join(' ') || undefined}
              steps={parsed.steps}
              note={parsed.note}
              tone={pickTone(wanted)}
            />
          )
        } else {
          renderedSections.push(
            <EdFlowTimeline
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="End-to-End Flow"
              heading={sec.h}
              subtitle={plainTexts.join(' ') || undefined}
              steps={parsed.steps}
              note={parsed.note}
              tone={pickTone(wanted)}
            />
          )
        }
        return
      }

      // Plain prose sections -> ChecklistPanel / Ledger / Manifesto / SplitTimeline / StatementSplit
      const combinedPts = plainTexts.flatMap(t => splitSentences(t))
      if (
        isCsPage &&
        ((url === '/consulting/poc-to-production' && /happy path/i.test(sec.h)) ||
          (url === '/solutions/supply-chain-and-procurement' && /integration and commercial/i.test(sec.h)) ||
          (url === '/solutions/business-process-orchestration' && /operating model/i.test(sec.h)))
      ) {
        renderedSections.push(
          <CsChecklistPanel
            key={sec.h}
            id={anchors[sec.h]}
            eyebrow={/happy path/i.test(sec.h) ? 'Exception Checklist' : 'Controls & Responsibility'}
            heading={sec.h}
            items={combinedPts}
            tone={pickTone(prevTone === 'cream' ? 'stone' : 'cream')}
          />
        )
        return
      }
      if (isCsPage && routePlan?.prose === 'ledger' && idx <= 2 && combinedPts.length >= 2) {
        renderedSections.push(
          <CsEditorialLedger
            key={sec.h}
            id={anchors[sec.h]}
            eyebrow={/deliver|outcome|measure/i.test(sec.h) ? 'Deliverables & Outcomes' : 'Key Points'}
            heading={sec.h}
            tone={pickTone(prevTone === 'cream' ? 'stone' : 'cream')}
            items={combinedPts.map(body => ({ title: '', body }))}
          />
        )
      } else if (isCsPage && routePlan?.prose === 'manifesto' && idx >= 1 && combinedPts.length >= 1) {
        renderedSections.push(
          <CsStatementBand
            key={sec.h}
            id={anchors[sec.h]}
            eyebrow={/outcome|measure/i.test(sec.h) ? 'Outcomes' : 'Strategic Focus'}
            heading={sec.h}
            paragraphs={plainTexts}
            tone={pickTone(prevTone === 'cream' ? 'stone' : 'cream')}
          />
        )
      } else if (combinedPts.length >= 3) {
        const wanted: EdTone = prevTone === 'cream' ? 'stone' : 'cream'
        renderedSections.push(
          <EdSplitTimeline
            key={sec.h}
            id={anchors[sec.h]}
            eyebrow={/deliver|outcome|measure/i.test(sec.h) ? 'Deliverables & Outcomes' : 'Design Principles'}
            heading={sec.h}
            points={combinedPts.map(body => ({ body }))}
            tone={pickTone(wanted)}
          />
        )
      } else {
        const wanted: EdTone = prevTone === 'cream' ? 'stone' : prevTone === 'stone' ? 'dark' : 'cream'
        renderedSections.push(
          <EdStatementSplit
            key={sec.h}
            id={anchors[sec.h]}
            eyebrow={/outcome|measure/i.test(sec.h) ? 'Outcomes' : eyebrowBase}
            heading={sec.h}
            paragraphs={plainTexts}
            tone={pickTone(wanted)}
          />
        )
      }
    })
  }

  const endCfg = isCsPage ? (END_VARIANTS[url] ?? { variant: 'compact-dark' }) : null
  const finalRel = endCfg?.relLimit ? page.rel.slice(0, endCfg.relLimit) : page.rel
  const computedMetrics =
    endMetrics ??
    (endCfg?.variant === 'scorecard' && /outcomes/i.test(last.h)
      ? splitMetricItems(last.items.map(b => b.p ?? '').join(' '))
      : undefined)

  const content = (
    <>
      <section className="phero">
        <div className="wrap">
          {isCsPage && (
            <nav className="cs-crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href={parent.href}>{heroEyebrow}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.title}</span>
            </nav>
          )}
          <HeroSignature title={page.title} eyebrow={heroEyebrow} backHref={parent.href} backLabel={parent.label} />
          <div className="hs-body">
            <p className="cp-intro cp-intro-head">{page.head}</p>
            {intro.map((b, i) => (
              <p key={i} className="cp-intro">
                {b.p}
              </p>
            ))}
            <div className="cp-ctas">
              <Link className="btn solid" href="/contact">
                {primary}
              </Link>
              {secondary && (
                <Link className="btn ghost" href={href(secondary)}>
                  {secondary}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {renderedSections}

      {endCfg ? (
        <CsPageEnd
          variant={endCfg.variant}
          eyebrow={endCfg.variant === 'scorecard' ? 'Outcomes & Next Step' : 'Next Step'}
          heading={last.h}
          copyBlocks={last.items.map(b => b.p ?? '').filter(Boolean)}
          primaryLabel={primary}
          secondaryLabel={secondary}
          secondaryHref={secondary ? href(secondary) : undefined}
          related={finalRel.map(r => ({ label: r, href: href(r) }))}
          metrics={computedMetrics}
          extraHeading={extraEndHeading}
          extraPoints={extraEndPoints}
          singlePrimary={endCfg.singlePrimary}
        />
      ) : (
        <EdBand tone="dark" className="ed-end">
          <div className="ed-end-inner">
            <EdEyebrow label="Next Step" icon="sparkles" />
            <h2 className="ed-end-h">{last.h}</h2>
            <div className="ed-end-copy">
              {last.items.map((b, i) => (
                <BulletText key={i} text={b.p} />
              ))}
            </div>
            <div className="cp-ctas ed-end-ctas">
              <Link className="btn solid" href="/contact">
                {primary}
              </Link>
              {secondary && (
                <Link className="btn ghost" href={href(secondary)}>
                  {secondary}
                </Link>
              )}
            </div>
            {page.rel.length > 0 && (
              <nav aria-label="Related pages">
                <ul className="ed-rel">
                  {page.rel.map(r => (
                    <li key={r}>
                      <Link href={href(r)}>{r}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </EdBand>
      )}
    </>
  )

  if (sectionKey === 'consulting' || sectionKey === 'solutions') {
    return (
      <CsMobileProvider>
        <div data-cs-scope={sectionKey}>{content}</div>
      </CsMobileProvider>
    )
  }

  return content
}
