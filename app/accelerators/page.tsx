import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import {
  EdBand,
  EdCardBoard,
  EdEyebrow,
  EdFlowTimeline,
  EdStatementSplit,
} from '@/components/EditorialSections'

export const metadata: Metadata = {
  title: 'AI agent templates, demos and blueprints | Nuroen',
  description: 'POCs, POTs, templates, reference architectures and multi-agent blueprints, each labelled by maturity.',
}

export default function Accelerators() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Resources / Solution Accelerators
          </div>
          <HeroSignature eyebrow="Resources" title="Solution Accelerators" backHref="/" backLabel="Back to Home" />
          <div className="hs-body">
            <p className="cp-intro">
              Demos, templates, blueprints and reference architectures for each industry solution. Every asset is labelled honestly by how mature it is.
            </p>
            <div className="cp-ctas">
              <Link className="btn solid" href="/contact">
                Book a workflow demo
              </Link>
              <Link className="btn ghost" href="/demo-center">
                Visit the Demo Center
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EdCardBoard
        tone="cream"
        eyebrow="Types of accelerator"
        heading="Six ways to start faster"
        cols={3}
        icon="sparkles"
        items={[
          {
            title: 'Proof of Concept (POC)',
            body: 'Shows that a use case works and is worth it for your business.',
            icon: 'target',
          },
          {
            title: 'Proof of Technology (POT)',
            body: 'Tests integration, performance, governance or execution in your environment.',
            icon: 'cpu',
          },
          {
            title: 'Interactive demo',
            body: 'Lets you experience a solution before you commit.',
            icon: 'eye',
          },
          {
            title: 'Workflow template',
            body: 'A reusable starting point your team can build on.',
            icon: 'workflow',
          },
          {
            title: 'Reference architecture',
            body: 'How an enterprise solution can be structured, end to end.',
            icon: 'compass',
          },
          {
            title: 'Multi-agent blueprint',
            body: 'Agent roles, shared state, hand-offs and controls, defined.',
            icon: 'branch',
          },
        ]}
      />

      <EdFlowTimeline
        tone="dark"
        eyebrow="Maturity labels"
        heading="You always know what you are looking at"
        icon="shield"
        steps={[
          { title: 'Reference architecture', body: 'A design pattern to adapt, not a finished product.', icon: 'compass' },
          { title: 'Available template', body: 'Built and ready to install.', icon: 'layers' },
          { title: 'Working demonstration', body: 'Runs end to end on sample data.', icon: 'eye' },
          { title: 'Production-proven', body: 'Running at a customer today.', icon: 'file' },
        ]}
        note="Library in preparation: Nuroen to list the accelerators available today with their industry, solution and maturity label."
      />

      <EdStatementSplit
        tone="stone"
        eyebrow="Prebuilt agents"
        heading="113 agents ready in the Nuroen catalog"
        icon="box"
        paragraphs={[
          'Across HR, IT, Finance, Manufacturing and Marketing, installed in one click, then edited and published under your rules.',
        ]}
        cta={
          <a className="btn solid" href="https://www.nuroen.ai/signup?source=nuroen.com">
            Browse the catalog in Nuroen
          </a>
        }
      />

      <EdBand tone="cream" id="faq">
        <div className="faq">
          <div style={{ marginBottom: 24 }}>
            <EdEyebrow label="FAQ" icon="compass" />
            <h2 className="ed-h2">Frequently asked questions</h2>
          </div>
          <details>
            <summary>What is a solution accelerator?</summary>
            <p>
              A ready starting point, such as a demo, template, blueprint or reference architecture, that shortens the time to build a solution.
            </p>
          </details>
          <details>
            <summary>Are these AI agent templates ready to install?</summary>
            <p>
              Each accelerator carries a maturity label. Templates marked &quot;Available template&quot; can be installed; reference architectures and blueprints are designs to adapt.
            </p>
          </details>
          <details>
            <summary>Can we adapt an accelerator to our policies?</summary>
            <p>
              Yes. That is the point: start from the architecture, then adapt it, alone, with us, or by us.
            </p>
          </details>
        </div>
      </EdBand>

      <CtaBand />
    </>
  )
}
