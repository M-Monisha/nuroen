import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import {
  EdBand,
  EdCardBoard,
  EdEyebrow,
  EdFlowTimeline,
} from '@/components/EditorialSections'

export const metadata: Metadata = {
  title: 'Getting started: from AI proof of concept to production | Nuroen',
  description: 'From one workflow to a running solution: demo, proof of concept, and a governed rollout.',
}

export default function GettingStarted() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / <Link href="/solutions">Solutions</Link> / Getting started
          </div>
          <HeroSignature eyebrow="Solutions" title="Getting Started" backHref="/solutions" backLabel="Back to Solutions" />
          <div className="hs-body">
            <p className="cp-intro">
              Most companies start small: one workflow, shown working under their own rules, then a proof of concept, then a governed rollout.
            </p>
            <div className="cp-ctas">
              <Link className="btn solid" href="/contact">
                Book a workflow demo
              </Link>
              <a className="btn ghost" href="https://www.nuroen.ai/signup?source=nuroen.com">
                Start free
              </a>
            </div>
          </div>
        </div>
      </section>

      <EdFlowTimeline
        tone="cream"
        eyebrow="Getting Started Path"
        heading="Four steps to a running solution"
        icon="rocket"
        steps={[
          {
            title: '1. Pick one workflow',
            body: 'A process your team runs today, with clear rules and real volume.',
            icon: 'target',
          },
          {
            title: '2. See it working',
            body: 'A workflow demo on Nuroen, with your approvals and record.',
            icon: 'eye',
          },
          {
            title: '3. Prove it',
            body: 'A proof of concept for business value, or a proof of technology for integration and governance.',
            icon: 'file',
          },
          {
            title: '4. Go live, carefully',
            body: 'Agents start with little freedom and earn more as you see the record.',
            icon: 'rocket',
          },
        ]}
      />

      <EdCardBoard
        tone="stone"
        eyebrow="Choose how to build"
        heading="Three engagement models"
        cols={3}
        icon="layers"
        items={[
          {
            eyebrow: 'Advisory',
            title: 'Build with Nuroen',
            body: 'Your team builds and adapts the solution on the Nuroen platform, starting from our templates and architectures, with our experts advising.',
            icon: 'compass',
          },
          {
            eyebrow: 'Co-build',
            title: 'Build together',
            body: "Your team and Nuroen's engineers build the solution side by side, so your people own it when it goes live.",
            icon: 'branch',
          },
          {
            eyebrow: 'Delivered',
            title: 'Built by Nuroen',
            body: 'Nuroen designs, builds and delivers a solution tailored to your systems, policies and approvals, under an agreed engagement.',
            icon: 'rocket',
          },
        ]}
      />

      <EdBand tone="cream" id="faq">
        <div className="faq">
          <div style={{ marginBottom: 24 }}>
            <EdEyebrow label="FAQ" icon="compass" />
            <h2 className="ed-h2">Frequently asked questions</h2>
          </div>
          <details>
            <summary>What is an AI proof of concept?</summary>
            <p>
              A short, focused project that shows an AI use case works and is worth it for your business, using your own process and data.
            </p>
          </details>
          <details>
            <summary>What is a proof of technology?</summary>
            <p>
              A test of integration, performance, governance or execution in your environment, to show the technology fits before rollout.
            </p>
          </details>
          <details>
            <summary>How do we choose the first workflow?</summary>
            <p>
              Pick one with real volume, clear rules and a measurable outcome. We can help you score candidates in the demo.
            </p>
          </details>
        </div>
      </EdBand>

      <CtaBand />
    </>
  )
}
