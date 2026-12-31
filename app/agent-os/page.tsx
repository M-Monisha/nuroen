import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'Nuroen Agent OS: AI agent builder for the enterprise',
  description: 'Build agents from plain language or 113 prebuilt agents, run them across your systems, and govern every step.',
}

export default function AgentOS() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Platform / Nuroen Agent OS</div>
        <div className="lbl" style={{marginBottom:8}}>Nuroen Agent OS</div>
        <HeroSignature title="Nuroen Agent OS" backHref="/platform" backLabel="Back to Platform" />
        <p className="hero-tagline">The AI agent builder and operating system for the enterprise</p>
        <p className="lead">The core of the Nuroen platform. Describe an outcome in plain words, or start from one of 113 prebuilt agents. Agent OS builds, tests and runs the agent across your systems, and stops for a person's approval where you say so.</p>
        <div style={{marginTop:18}}><span className="badge">Available</span></div>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><a className="btn ghost" href="https://www.nuroen.ai/signup?source=nuroen.com">Start free</a></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">What it does</div><h2 style={{marginTop:14}}>Four jobs in one system</h2></div>
        <div className="grid4">
          <article data-reveal><div className="n">01</div><h3>Build</h3><p>From plain language or the template library; web platform and IDE.</p></article>
          <article data-reveal><div className="n">02</div><h3>Orchestrate</h3><p>Single agents, multi-step workflows, or many agents working together.</p></article>
          <article data-reveal><div className="n">03</div><h3>Govern</h3><p>Freedom levels, approvals, rules checked at run time, spending limits and a stop button.</p></article>
          <article data-reveal><div className="n">04</div><h3>Deploy</h3><p>Hosted by us, a private copy, your own cloud, or your own servers.</p></article>
        </div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">From the catalog</div><h2 style={{marginTop:14}}>Start from a prebuilt agent</h2></div><p className="lead">Examples from the Nuroen catalog, installed in one click and then edited and published under your rules.</p></div>
        <div className="cards3">
          <article data-reveal><div className="lbl">Service management · Agent</div><h3>Access / Identity Provisioning</h3><p>Provisions and removes access with least-privilege checks and an approval gate.</p></article>
          <article data-reveal><div className="lbl">Governance · Agent</div><h3>AML Monitoring &amp; SAR Drafting</h3><p>Monitors transaction patterns against anti-money-laundering rules and drafts an audit-ready report for a person to approve.</p></article>
          <article data-reveal><div className="lbl">Marketing · Workflow</div><h3>Ad-Spend Anomaly Guard</h3><p>An hourly watch over Meta Ads and Google Ads spend that flags campaigns running away from plan.</p></article>
        </div>
      </div></section>

      <section className="scene dark" id="ledger" data-scene>
        <div className="stage"><div className="wrap">
          <div>
            <div className="lbl">Accountability</div>
            <h2 style={{marginTop:14}}>Every step, on the record</h2>
            <p className="lead" style={{marginTop:18}}>When an auditor asks what an agent did and who allowed it, the answer is already written down, in order, with evidence.</p>
          </div>
          <div>
            <Image className="shot" src="/img/app/dark-05.webp" alt="Audit trail of a run, sample data" width={2880} height={1800} sizes="(max-width:900px) 90vw, 55vw" />
            <p className="note">Illustrative example, not customer data.</p>
          </div>
        </div></div>
      </section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">AI agent builder</div><h2 style={{marginTop:14}}>An AI agent builder made for business teams, with enterprise controls built in</h2></div><div className="prose"><p>Nuroen Agent OS lets anyone describe an outcome in plain words: "draft a credit memo for every new SME loan application". It builds the agent, tests it in a playground, and runs it with the approver you name. Teams that want a head start install one of 113 prebuilt agents and adapt it.</p><p>What makes it an operating system rather than a builder is what happens after: agents run across your connected systems, hand work to each other, stay within spending limits and freedom levels, and write every step to a record you can export.</p></div></div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What is Nuroen Agent OS?</summary><p>Nuroen's core platform for building, orchestrating, governing and deploying enterprise AI agents. It is available today.</p></details>
        <details><summary>Can we build agents without code?</summary><p>Yes. Describe the outcome in plain words or start from a prebuilt agent. Developers can also work in the IDE.</p></details>
        <details><summary>How much does it cost?</summary><p>There is a free plan, monthly plans from $15 to $199, and custom Enterprise pricing. See the Pricing page.</p></details>
      </div></section>

      <CtaBand heading="See Nuroen Agent OS on your workflow." />
    </>
  )
}
