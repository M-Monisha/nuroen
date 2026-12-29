import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Agentic AI consulting and AI agent development | Nuroen',
  description: 'Solution architecture, multi-agent design, integration, POC to production and rollout, delivered on Nuroen.',
}

export default function Consulting() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Consulting</div>
        <div className="lbl" style={{marginBottom:8}}>Agentic AI Consulting</div>
        <h1>Enterprise solutions, delivered on Nuroen.</h1>
        <p className="lead">Your workflow will overlap with our architectures, but it won't be identical. Our consultants adapt Nuroen's solutions to your policies, systems and approvals, and can build the whole solution for you.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Discuss an engagement</Link></div>
        <div className="toc2"><a href="#architecture">Solution architecture &amp; workflow design</a><a href="#multi-agent">Multi-agent system design</a><a href="#integration">Enterprise integration</a><a href="#poc">POC to production</a><a href="#rollout">Deployment &amp; rollout</a><a href="#models">Engagement models</a></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Services</div><h2 style={{marginTop:14}}>Five services, from design to rollout.</h2></div>
        <div className="sols">
          <div className="sol" id="architecture" data-reveal><h3>Solution architecture &amp; workflow design</h3><p>We map your lifecycle, policies and approval chain onto a Nuroen solution design: which agents, which hand-offs, where people decide.</p><span></span></div>
          <div className="sol" id="multi-agent" data-reveal><h3>Multi-agent system design</h3><p>We define each agent's job, the shared state they work on, how work passes between them, and the controls at every step.</p><span></span></div>
          <div className="sol" id="integration" data-reveal><h3>Enterprise integration</h3><p>We connect Nuroen to your core systems, data and company login, so agents work with the real records.</p><span></span></div>
          <div className="sol" id="poc" data-reveal><h3>POC to production</h3><p>A proof of concept to show business value, a proof of technology to test integration and governance, then a path to production.</p><span></span></div>
          <div className="sol" id="rollout" data-reveal><h3>Deployment &amp; rollout</h3><p>We deploy in the model you choose, train your teams, and widen agents' freedom step by step as trust grows.</p><span></span></div>
        </div>
      </div></section>

      <section className="band" id="product-engineering"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Selective product engineering</div><h2 style={{marginTop:14}}>Specialised products, built by select engagement.</h2></div><p className="lead">Beyond solutions on the Nuroen platform, we take on selected projects where complex technology, domain knowledge and software architecture meet.</p></div>
        <div className="ctas"><Link className="btn ghost" href="/contact">Discuss a product engagement</Link></div>
      </div></section>

      <section className="band mist" id="models"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Engagement models</div><h2 style={{marginTop:14}}>Advisory, co-build or delivered.</h2></div>
        <div className="cards3">
          <article data-reveal><div className="lbl">Advisory</div><h3>Build with Nuroen</h3><p>Your team builds and adapts the solution on the Nuroen platform, starting from our templates and architectures, with our experts advising.</p></article>
          <article data-reveal><div className="lbl">Co-build</div><h3>Build together</h3><p>Your team and Nuroen's engineers build the solution side by side, so your people own it when it goes live.</p></article>
          <article data-reveal><div className="lbl">Delivered</div><h3>Built by Nuroen</h3><p>Nuroen designs, builds and delivers a solution tailored to your systems, policies and approvals, under an agreed engagement.</p></article>
        </div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Agentic AI consulting</div><h2 style={{marginTop:14}}>Agentic AI consulting from the team that builds the platform.</h2></div><div className="prose"><p>Many AI consulting firms design solutions on someone else's technology. Nuroen's consultants work on the platform their own company builds, and start from Nuroen's reference architectures for banking, insurance, healthcare and manufacturing. That shortens the path from a design to something running under your controls.</p><p>A typical engagement starts with one workflow: we map the lifecycle, the policies and the approval chain, agree what success looks like, and prove it in a proof of concept before rolling it out.</p></div></div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What do agentic AI consulting services include?</summary><p>Solution architecture and workflow design, multi-agent system design, enterprise integration, proof of concept to production, and deployment and rollout.</p></details>
        <details><summary>Are you an AI agent development company?</summary><p>Yes, in the sense that Nuroen can design and build the whole solution for you (the Delivered model), on its own platform.</p></details>
        <details><summary>How long does a proof of concept take?</summary><p>It depends on the workflow and integrations. Scope and timing are agreed at the start of each engagement.</p></details>
        <details><summary>Who owns the solution afterwards?</summary><p>In the Advisory and Co-build models, your team builds and owns it. In the Delivered model, ownership and support are set in the agreement.</p></details>
      </div></section>

      <CtaBand heading="Tell us the workflow. We'll propose the engagement." />
    </>
  )
}
