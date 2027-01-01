import Link from 'next/link'
import { notFound } from 'next/navigation'
import pages from '@/data/content.json'
import HeroSignature from '@/components/HeroSignature'
import BulletText from '@/components/BulletText'
import {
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

  // Special archetype A: 4 Industry Hubs (2 flagship workflows -> dual vertical timelines)
  if (INDUSTRY_HUBS.has(url) && sections.length >= 2) {
    const [wf1, wf2, ...rest] = sections
    renderedSections.push(
      <EdDualTimelines
        key="industry-dual"
        eyebrow={`${page.title} Lifecycles`}
        heading="Core business workflows"
        tone={pickTone('cream')}
        columns={[
          {
            id: anchors[wf1.h],
            title: wf1.h,
            points: wf1.items.flatMap(b => splitSentences(b.p ?? '')),
          },
          {
            id: anchors[wf2.h],
            title: wf2.h,
            points: wf2.items.flatMap(b => splitSentences(b.p ?? '')),
          },
        ]}
      />
    )
    rest.forEach((sec, idx) => {
      const arrowItem = sec.items.find(b => isArrowChain(b.p))
      if (arrowItem) {
        const parsed = parseArrowChain(arrowItem.p!)
        renderedSections.push(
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
      } else {
        const pts = sec.items.flatMap(b => splitSentences(b.p ?? ''))
        if (pts.length >= 3) {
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
    // Special archetype B: Engagement Models — 3 model pill/card board + matrix + independent path
    const modelSecs = sections.slice(0, 3)
    const independent = sections[3]
    renderedSections.push(
      <EdCardBoard
        key="em-cards"
        eyebrow="Engagement Models"
        heading="Three ways to engage Nuroen"
        subtitle="Select the level of implementation ownership and collaboration that fits your internal team."
        cols={3}
        tone={pickTone('cream')}
        items={modelSecs.map((m, i) => ({
          eyebrow: `Model 0${i + 1}`,
          title: m.h,
          body: m.items.map(x => x.p ?? '').join(' '),
          icon: i === 0 ? 'compass' : i === 1 ? 'branch' : 'rocket',
        }))}
      />
    )
    renderedSections.push(
      <EdComparisonTable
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
      renderedSections.push(
        <EdStatementSplit
          key={independent.h}
          eyebrow="Self-Build Path"
          heading={independent.h}
          paragraphs={independent.items.map(b => b.p ?? '').filter(Boolean)}
          tone={pickTone('cream')}
        />
      )
    }
  } else {
    // Standard rich archetype: vary rhythm across Matrix, PillRows, FlowTimeline, SplitTimeline, CardBoard, StatementSplit
    sections.forEach((sec, idx) => {
      const labeled = sec.items.map(splitLabeled).filter((m): m is RegExpMatchArray => !!m)
      const arrowItem = sec.items.find(b => isArrowChain(b.p))
      const plainTexts = sec.items.filter(b => !isArrowChain(b.p) && !splitLabeled(b)).map(b => b.p ?? '').filter(Boolean)

      if (labeled.length >= 2) {
        const edItems = labeled.map(m => ({ title: m[1], body: m[2] }))
        if (url === '/platform/deploy-and-sovereignty' && idx === 0) {
          renderedSections.push(
            <EdCardBoard
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="Deployment Boundaries"
              heading={sec.h}
              cols={4}
              items={edItems}
              tone={pickTone('cream')}
            />
          )
        } else if (url === '/solutions/getting-started' && idx === 0) {
          renderedSections.push(
            <EdFlowTimeline
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow="Getting Started Path"
              heading={sec.h}
              steps={edItems}
              tone={pickTone('cream')}
            />
          )
        } else if (url === '/platform/integrations' && idx === 0) {
          renderedSections.push(
            <EdPillRows
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow={eyebrowBase}
              heading={sec.h}
              items={edItems}
              tone={pickTone('stone')}
            />
          )
        } else if (DARK_FIRST_ROUTES.has(url) && idx === 0) {
          renderedSections.push(
            <EdMatrixSplit
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow={eyebrowBase}
              heading={sec.h}
              items={edItems}
              tone={pickTone('cream')}
            />
          )
        } else if (idx % 2 === 0 && (url.startsWith('/consulting/') || url.startsWith('/solutions/'))) {
          // Alternate between PillRows and CardBoard so adjacent subpages feel curated, not cloned
          const hash = url.length % 2
          if (hash === 0) {
            renderedSections.push(
              <EdPillRows
                key={sec.h}
                id={anchors[sec.h]}
                eyebrow={eyebrowBase}
                heading={sec.h}
                items={edItems}
                tone={pickTone('cream')}
              />
            )
          } else {
            renderedSections.push(
              <EdMatrixSplit
                key={sec.h}
                id={anchors[sec.h]}
                eyebrow={eyebrowBase}
                heading={sec.h}
                items={edItems}
                tone={pickTone('cream')}
              />
            )
          }
        } else {
          renderedSections.push(
            <EdCardBoard
              key={sec.h}
              id={anchors[sec.h]}
              eyebrow={eyebrowBase}
              heading={sec.h}
              cols={edItems.length === 4 ? 2 : 3}
              items={edItems}
              tone={pickTone('cream')}
            />
          )
        }
        return
      }

      if (arrowItem) {
        const parsed = parseArrowChain(arrowItem.p!)
        const wanted: EdTone = prevTone === 'dark' ? 'cream' : idx === 1 ? 'dark' : 'stone'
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
        return
      }

      // Plain prose sections -> split into structured SplitTimeline or unboxed StatementSplit
      const combinedPts = plainTexts.flatMap(t => splitSentences(t))
      if (combinedPts.length >= 3) {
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

  return (
    <>
      <section className="phero">
        <div className="wrap">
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
    </>
  )
}
