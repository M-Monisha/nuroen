import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'AI governance platform: Runtime Governance | Nuroen',
  description: 'Freedom levels, approvals, rules checked at run time, spending limits, a kill-switch and a step-by-step record for every AI agent.',
}

export default function Governance() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Platform / Runtime Governance</div>
        <div className="lbl" style={{marginBottom:8}}>Runtime Governance</div>
        <h1>Control built into every agent, at run time.</h1>
        <p className="lead">You decide what each agent may do, what it may spend and who must approve. The rules are checked at the moment an agent acts, not afterwards, and every step is written down.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/trust">Trust &amp; Security</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Freedom levels</div><h2 style={{marginTop:14}}>Four levels, from manual to full.</h2></div><p className="lead">Each agent has a freedom level. You raise it only when you are ready.</p></div>
        <div className="cards2">
          <article data-reveal><div className="lbl">L0</div><h3>Manual</h3><p>A person runs every step.</p></article>
          <article data-reveal><div className="lbl">L1</div><h3>Assisted</h3><p>The agent suggests; a person acts.</p></article>
          <article data-reveal><div className="lbl">L2</div><h3>Policy-gated</h3><p>The agent acts within policy and stops for approval when risk is high.</p></article>
          <article data-reveal><div className="lbl">L3</div><h3>Full</h3><p>The agent runs unattended within caps; destructive actions still need approval.</p></article>
        </div>
        <div className="ph">Level names and descriptions as shown in the Nuroen app (December 2026). Nuroen to confirm the official wording before launch.</div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Controls</div><h2 style={{marginTop:14}}>Every way you stay in control.</h2></div>
        <div className="ctl">
          <div data-reveal><h3>Approval steps</h3><p>Important actions pause until a named person approves them.</p></div>
          <div data-reveal><h3>Risk × freedom gate</h3><p>Which risk levels stop an agent at each freedom level.</p></div>
          <div data-reveal><h3>Rules at run time</h3><p>Your policies are checked the moment an agent acts.</p></div>
          <div data-reveal><h3>Spending limits and hard caps</h3><p>A budget for each agent and upper limits no agent can exceed.</p></div>
          <div data-reveal><h3>Kill-switch</h3><p>Stop every agent in a workspace, or any single agent, instantly.</p></div>
          <div data-reveal><h3>Step-by-step record</h3><p>A record built so past entries can't be quietly changed, downloadable for your security team.</p></div>
        </div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Industry guardrail packs</div><h2 style={{marginTop:14}}>Precautions for regulated work, applied per agent.</h2></div><p className="lead">Packs stack with your own policy controls.</p></div>
        <div className="cards3">
          <article data-reveal><div className="lbl">Healthcare</div><h3>PHI</h3><p>Precautions for patient health information.</p></article>
          <article data-reveal><div className="lbl">Finance</div><h3>SOX</h3><p>Precautions for financial reporting controls.</p></article>
          <article data-reveal><div className="lbl">Public sector</div><h3>GDPR</h3><p>Precautions for personal data under EU privacy law.</p></article>
        </div>
        <p className="lead" style={{marginTop:20,fontSize:15}}>Guardrail packs apply precautions; they are not certifications. See <Link href="/trust">Trust &amp; Security</Link> for certification status.</p>
      </div></section>

      <section className="scene dark" id="ledger" data-scene aria-label="Example of a recorded agent action">
        <div className="stage"><div className="wrap">
          <div>
            <div className="lbl">Accountability</div>
            <h2 style={{marginTop:14}}>Every step, on the record.</h2>
            <p className="lead" style={{marginTop:18}}>When an auditor asks what an agent did and who allowed it, the answer is already written down, in order, with evidence.</p>
          </div>
          <div>
            <Image className="shot" src="/img/app/dark-05.webp" alt="Audit trail of a run, sample data" width={2880} height={1800} sizes="(max-width:900px) 90vw, 55vw" />
            <p className="note">Illustrative example, not customer data.</p>
          </div>
        </div></div>
      </section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Human in the loop</div><h2 style={{marginTop:14}}>Human-in-the-loop AI, designed in rather than bolted on.</h2></div><div className="prose"><p>Human-in-the-loop AI means a person reviews or approves certain AI actions before they take effect. Most companies agree with the idea; the difficulty is making it work at scale without slowing everything down.</p><p>Nuroen does it with freedom levels and a risk-by-freedom gate: you decide which risk levels stop an agent at each level of freedom. Low-risk steps flow; high-risk ones wait for the named approver. Every decision is recorded with who made it and when.</p></div></div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What is an AI governance platform?</summary><p>Software that lets a company set and enforce rules for its AI systems: what they may do, who approves what, spending limits, and a record for audit. Nuroen builds governance into the agent platform itself.</p></details>
        <details><summary>What does human in the loop mean?</summary><p>A person reviews or approves certain AI actions before they take effect.</p></details>
        <details><summary>Can we stop an agent immediately?</summary><p>Yes. The kill-switch stops every agent in a workspace, or any single agent, instantly.</p></details>
        <details><summary>Are guardrail packs certifications?</summary><p>No. Packs such as PHI, SOX and GDPR apply precautions. Certification status is on the Trust &amp; Security page.</p></details>
      </div></section>

      <CtaBand heading="Show your risk team the record before they ask." body="We'll walk your security and audit leads through approvals, freedom levels and the record, on a workflow of your choice." />
    </>
  )
}
