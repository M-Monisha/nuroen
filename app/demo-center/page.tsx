import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import { EdBand, EdEyebrow, EdPillRows } from '@/components/EditorialSections'

export const metadata: Metadata = {
  title: 'AI agent demos: Demo Center | Nuroen',
  description: 'Watch Nuroen solutions run, try it free, or book a live demo on your own workflow.',
}

export default function DemoCenter() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Resources / Demo Center
          </div>
          <HeroSignature eyebrow="Resources" title="Demo Center" backHref="/" backLabel="Back to Home" />
          <div className="hs-body">
            <p className="cp-intro">
              Watch a solution run, or ask for a live demo on your own workflow, with your approvals and record.
            </p>
            <div className="cp-ctas">
              <Link className="btn solid" href="/contact">
                Book a workflow demo
              </Link>
              <Link className="btn ghost" href="/accelerators">
                Solution Accelerators
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EdPillRows
        tone="cream"
        eyebrow="How demos work"
        heading="Three ways to see it"
        icon="eye"
        items={[
          { title: 'Watch', body: 'Short recorded walkthroughs of solutions and products.', icon: 'eye' },
          { title: 'Try', body: 'Start free in Nuroen and build your first agent.', icon: 'zap' },
          {
            title: 'Bring your workflow',
            body: 'A live session built around one process your team runs today.',
            icon: 'workflow',
          },
        ]}
        footerNote="Nuroen to supply the list of recorded demos for this page."
      />

      <EdBand tone="stone" id="faq">
        <div className="faq">
          <div style={{ marginBottom: 24 }}>
            <EdEyebrow label="FAQ" icon="compass" />
            <h2 className="ed-h2">Frequently asked questions</h2>
          </div>
          <details>
            <summary>What happens in a workflow demo?</summary>
            <p>
              A 30-minute session built around one process your team runs today, showing it with your approvals, freedom levels and the step-by-step record.
            </p>
          </details>
          <details>
            <summary>Can we try Nuroen ourselves?</summary>
            <p>Yes. Start free from the Pricing page and build your first agent.</p>
          </details>
        </div>
      </EdBand>

      <CtaBand />
    </>
  )
}
