import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'AI in insurance: underwriting and claims | Nuroen',
  description: 'Five lifecycle solutions for insurers, from quote and underwriting to claims, recovery and renewal.',
}

export default function Insurance() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/solutions">Solutions</Link> / Insurance</div>
        <div className="lbl" style={{marginBottom:8}}>Insurance</div>
        <HeroSignature title="Insurance" backHref="/solutions" backLabel="Back to Solutions" />
        <p className="hero-tagline">From quote to claim to renewal, with a person in charge of every decision that matters</p>
        <p className="lead">Five lifecycle solutions for insurers, covering motor, health, commercial, life and embedded insurance.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/consulting">Talk to a consultant</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <figure className="ibanner" data-reveal><Image src="/img/ind_insurance.jpg" alt="Two people reviewing claim documents" loading="lazy" width={1200} height={687} /></figure>
        <div style={{marginTop:46}}><div className="sec-head" data-reveal><div><div className="lbl">Solutions</div><h2 style={{marginTop:14}}>5 lifecycle solutions for insurance</h2></div><p className="lead">Each solution covers a whole lifecycle, with the agents, controls and approvals it needs.</p></div></div>
        <div className="sols">
          <Link className="sol" href="/motor-insurance" data-reveal><h3>Motor &amp; Auto Insurance</h3><p>Quote, bind, claims, recovery and renewal</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/health-and-group-benefits" data-reveal><h3>Health &amp; Group Benefits</h3><p>Eligibility, authorization, claims and utilization</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/commercial-and-specialty-insurance" data-reveal><h3>Commercial &amp; Specialty Lines</h3><p>Risk engineering, underwriting and complex claims</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/life-and-annuities" data-reveal><h3>Life, Annuities &amp; Protection</h3><p>Application, underwriting, servicing and persistency</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/embedded-and-parametric-insurance" data-reveal><h3>Embedded &amp; Parametric Insurance</h3><p>Event-driven issuance, verification and settlement</p><span className="more">View solution →</span></Link>
        </div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">AI in insurance</div><h2 style={{marginTop:14}}>Where AI agents help insurers</h2></div><div className="prose"><p>Insurance is a chain of judgements supported by a mountain of paperwork: submissions, evidence, claims documents, estimates and renewals. AI agents can read, check and organise that material at volume, so underwriters and adjusters spend their time on decisions.</p><p>On Nuroen, payouts above your limits, fraud signals, declines and coverage exceptions always stop for a person. A full record of each agent step and approval supports regulatory oversight.</p></div></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">How it works in Insurance</div><h2 style={{marginTop:14}}>Agents across the lifecycle, people where it matters</h2></div>
        <div className="cards3">
          <article data-reveal><h3>One shared record</h3><p>Every agent in the lifecycle works on the same case, so nothing is re-keyed or lost between teams.</p></article>
          <article data-reveal><h3>Your policies at every step</h3><p>Your rules are checked when an agent acts, and important decisions wait for the right person.</p></article>
          <article data-reveal><h3>Proof for reviewers</h3><p>Every step is recorded with who approved it, ready for internal audit and regulators.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>How is AI used in insurance?</summary><p>AI agents read submissions and claims, check cover and appetite, compare estimates, flag fraud signals and prepare files for underwriters and adjusters. People make the decisions.</p></details>
        <details><summary>Can an AI agent pay a claim?</summary><p>Only within limits you set. Payouts above your limit, and any claim with a fraud signal, wait for a named approver.</p></details>
        <details><summary>Which lines of business does Nuroen cover?</summary><p>Motor &amp; Auto, Health &amp; Group Benefits, Commercial &amp; Specialty, Life, Annuities &amp; Protection, and Embedded &amp; Parametric insurance.</p></details>
        <details><summary>Does Nuroen replace our core systems?</summary><p>No. Nuroen works alongside the systems you already run and connects to them.</p></details>
        <details><summary>How do we get started?</summary><p>Book a workflow demo with one process your team runs today.</p></details>
      </div></section>

      <CtaBand heading="Bring one insurance workflow." />
    </>
  )
}
