import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Getting started: from AI proof of concept to production | Nuroen',
  description: 'From one workflow to a running solution: demo, proof of concept, and a governed rollout.',
}

export default function GettingStarted() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/solutions">Solutions</Link> / Getting started</div>
        <h1>From one workflow and an AI proof of concept to a running solution.</h1>
        <p className="lead">Most companies start small: one workflow, shown working under their own rules, then a proof of concept, then a governed rollout.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><a className="btn ghost" href="https://www.nuroen.ai/signup?source=nuroen.com">Start free</a></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="steps" data-reveal>
          <div className="rail"><i></i></div>
          <article><h3>1. Pick one workflow</h3><p>A process your team runs today, with clear rules and real volume.</p></article>
          <article><h3>2. See it working</h3><p>A workflow demo on Nuroen, with your approvals and record.</p></article>
          <article><h3>3. Prove it</h3><p>A proof of concept for business value, or a proof of technology for integration and governance.</p></article>
          <article><h3>4. Go live, carefully</h3><p>Agents start with little freedom and earn more as you see the record.</p></article>
        </div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Choose how to build</div><h2 style={{marginTop:14}}>Three engagement models.</h2></div>
        <div className="cards3">
          <article data-reveal><div className="lbl">Advisory</div><h3>Build with Nuroen</h3><p>Your team builds and adapts the solution on the Nuroen platform, starting from our templates and architectures, with our experts advising.</p></article>
          <article data-reveal><div className="lbl">Co-build</div><h3>Build together</h3><p>Your team and Nuroen's engineers build the solution side by side, so your people own it when it goes live.</p></article>
          <article data-reveal><div className="lbl">Delivered</div><h3>Built by Nuroen</h3><p>Nuroen designs, builds and delivers a solution tailored to your systems, policies and approvals, under an agreed engagement.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What is an AI proof of concept?</summary><p>A short, focused project that shows an AI use case works and is worth it for your business, using your own process and data.</p></details>
        <details><summary>What is a proof of technology?</summary><p>A test of integration, performance, governance or execution in your environment, to show the technology fits before rollout.</p></details>
        <details><summary>How do we choose the first workflow?</summary><p>Pick one with real volume, clear rules and a measurable outcome. We can help you score candidates in the demo.</p></details>
      </div></section>

      <CtaBand />
    </>
  )
}
