import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'AI agent templates, demos and blueprints | Nuroen',
  description: 'POCs, POTs, templates, reference architectures and multi-agent blueprints, each labelled by maturity.',
}

export default function Accelerators() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Resources / Solution Accelerators</div>
        <div className="lbl" style={{marginBottom:8}}>Solution Accelerators</div>
        <h1>AI agent templates, blueprints and demos.</h1>
        <p className="lead">Demos, templates, blueprints and reference architectures for each industry solution. Every asset is labelled honestly by how mature it is.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/demo-center">Visit the Demo Center</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Types of accelerator</div><h2 style={{marginTop:14}}>Six ways to start faster.</h2></div>
        <div className="cards3">
          <article data-reveal><h3>Proof of Concept (POC)</h3><p>Shows that a use case works and is worth it for your business.</p></article>
          <article data-reveal><h3>Proof of Technology (POT)</h3><p>Tests integration, performance, governance or execution in your environment.</p></article>
          <article data-reveal><h3>Interactive demo</h3><p>Lets you experience a solution before you commit.</p></article>
          <article data-reveal><h3>Workflow template</h3><p>A reusable starting point your team can build on.</p></article>
          <article data-reveal><h3>Reference architecture</h3><p>How an enterprise solution can be structured, end to end.</p></article>
          <article data-reveal><h3>Multi-agent blueprint</h3><p>Agent roles, shared state, hand-offs and controls, defined.</p></article>
        </div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Maturity labels</div><h2 style={{marginTop:14}}>You always know what you are looking at.</h2></div>
        <div className="grid4">
          <article data-reveal><h3>Reference architecture</h3><p>A design pattern to adapt, not a finished product.</p></article>
          <article data-reveal><h3>Available template</h3><p>Built and ready to install.</p></article>
          <article data-reveal><h3>Working demonstration</h3><p>Runs end to end on sample data.</p></article>
          <article data-reveal><h3>Production-proven</h3><p>Running at a customer today.</p></article>
        </div>
        <div className="ph">Library in preparation: Nuroen to list the accelerators available today with their industry, solution and maturity label.</div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Prebuilt agents</div><h2 style={{marginTop:14}}>113 agents ready in the Nuroen catalog.</h2></div><p className="lead">Across HR, IT, Finance, Manufacturing and Marketing, installed in one click, then edited and published under your rules.</p></div>
        <div className="ctas" data-reveal><a className="btn solid" href="https://www.nuroen.ai/signup?source=nuroen.com">Browse the catalog in Nuroen</a></div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What is a solution accelerator?</summary><p>A ready starting point, such as a demo, template, blueprint or reference architecture, that shortens the time to build a solution.</p></details>
        <details><summary>Are these AI agent templates ready to install?</summary><p>Each accelerator carries a maturity label. Templates marked "Available template" can be installed; reference architectures and blueprints are designs to adapt.</p></details>
        <details><summary>Can we adapt an accelerator to our policies?</summary><p>Yes. That is the point: start from the architecture, then adapt it, alone, with us, or by us.</p></details>
      </div></section>

      <CtaBand />
    </>
  )
}
