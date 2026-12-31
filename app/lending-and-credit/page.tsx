import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'AI in lending: intelligent lending and credit operations | Nuroen',
  description: 'Governed AI agents across the lending lifecycle: origination, underwriting, servicing and collections, on one shared loan record with human approval.',
}

export default function LendingAndCredit() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/solutions">Solutions</Link> / <Link href="/banking">Banking &amp; Payments</Link> / Lending &amp; Credit</div>
        <div className="lbl" style={{marginBottom:8}}>Lending &amp; Credit</div>
        <HeroSignature title="Lending & Credit" backHref="/banking" backLabel="Back to Banking & Payments" />
        <p className="hero-tagline">Intelligent lending and credit operations</p>
        <p className="lead">Connected, governed intelligence across the lending lifecycle, from customer acquisition and origination to underwriting, servicing and collections. Specialised AI agents prepare the work; your credit team makes the decisions.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><a className="btn ghost" href="#architecture">Explore the architecture</a></div>
        <div className="toc2"><a href="#challenges">Challenges</a><a href="#lifecycle">Lifecycle</a><a href="#architecture">Architecture</a><a href="#governance">Governance</a><a href="#outcomes">Outcomes</a><a href="#engage">Engagement</a><a href="#faq">FAQ</a></div>
      </div></section>

      <section className="band" id="challenges"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Business challenges</div><h2 style={{marginTop:14}}>Why lending and credit needs connected intelligence</h2></div><p className="lead">Work is split across teams, documents and systems, so cases wait, get re-keyed and lose their history.</p></div>
        <div className="cards3">
          <article data-reveal><h3>Slow origination</h3><p>Documents are collected, checked and re-keyed by hand before a credit decision can even start.</p></article>
          <article data-reveal><h3>Underwriting rework</h3><p>Files go back and forth when analysis, policy checks and the credit memo are prepared separately.</p></article>
          <article data-reveal><h3>Late risk signals</h3><p>Covenant breaches and early delinquency are spotted late, when there are fewer options left.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="lifecycle"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one loan state</h2></div>
        <div className="life" data-reveal>
          <div><b>01</b><h3>Acquisition &amp; origination</h3><p>Intake · Documents · Eligibility</p></div>
          <div><b>02</b><h3>Underwriting &amp; risk</h3><p>Financial analysis · Policy · Credit memo</p></div>
          <div><b>03</b><h3>Disbursement &amp; servicing</h3><p>Drawdowns · Covenants · Monitoring</p></div>
          <div><b>04</b><h3>Collections &amp; growth</h3><p>Delinquency · Retention · Refinancing</p></div>
        </div>
        <div className="shared" data-reveal><span>Shared loan state</span><span>Policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
      </div></section>

      <section className="band" id="architecture"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Multi-agent architecture</div><h2 style={{marginTop:14}}>Specialised agents, working on the same record</h2></div><p className="lead">Each stage has an agent with one clear job. They read and write one shared record and hand work to each other, with approvals where you require them.</p></div>
        <div className="grid4">
          <article data-reveal><div className="n">01</div><h3>Acquisition agent</h3><p>Collects the application, checks the documents are complete and extracts the data.</p></article>
          <article data-reveal><div className="n">02</div><h3>Underwriting agent</h3><p>Prepares the financial analysis, checks it against your credit policy and drafts the credit memo for a person to decide.</p></article>
          <article data-reveal><div className="n">03</div><h3>Disbursement agent</h3><p>Tracks drawdowns and covenants, and raises an alert when something changes.</p></article>
          <article data-reveal><div className="n">04</div><h3>Collections agent</h3><p>Spots early delinquency, prepares outreach and flags retention and refinancing opportunities.</p></article>
        </div>
        <div className="idline" data-reveal><b>Enterprise integration:</b> connects to your loan origination system, core banking, document stores and credit bureau data through Nuroen connectors. Which systems, and how, is set during solution design.</div>
      </div></section>

      <section className="band mist" id="governance"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Governance</div><h2 style={{marginTop:14}}>You decide where people approve</h2></div><p className="lead">Your policies are checked at the moment an agent acts, and these steps always stop for a person.</p></div>
        <div className="cards3">
          <article data-reveal><h3>Credit decisions and limit changes</h3><p>Waits for the approver you name, and the decision is recorded.</p></article>
          <article data-reveal><h3>Disbursements above your set threshold</h3><p>Waits for the approver you name, and the decision is recorded.</p></article>
          <article data-reveal><h3>Write-offs, restructures and settlements</h3><p>Waits for the approver you name, and the decision is recorded.</p></article>
        </div>
      </div></section>

      <section className="band" id="outcomes"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Target business outcomes</div><h2 style={{marginTop:14}}>What this solution is designed to improve</h2></div><p className="lead">Target outcomes to measure against your own baseline in a pilot.</p></div>
        <div className="grid4">
          <article data-reveal><h3>Faster origination</h3></article>
          <article data-reveal><h3>Less underwriting rework</h3></article>
          <article data-reveal><h3>Earlier portfolio risk detection</h3></article>
          <article data-reveal><h3>More efficient servicing</h3></article>
        </div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Demonstrations &amp; accelerators</div><h2 style={{marginTop:14}}>Start from what already exists</h2></div>
        <div className="ph">Nuroen to list the Lending &amp; Credit demos, templates and blueprints available today.</div>
        <div className="ctas" style={{marginTop:26}}><Link className="btn ghost" href="/accelerators">All solution accelerators</Link></div>
      </div></section>

      <section className="band" id="engage"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Engagement options</div><h2 style={{marginTop:14}}>Build it yourself, together, or let us build it</h2></div>
        <div className="cards3">
          <article data-reveal><div className="lbl">Advisory</div><h3>Build with Nuroen</h3><p>Your team builds and adapts the solution on the Nuroen platform, starting from our templates and architectures, with our experts advising.</p></article>
          <article data-reveal><div className="lbl">Co-build</div><h3>Build together</h3><p>Your team and Nuroen's engineers build the solution side by side, so your people own it when it goes live.</p></article>
          <article data-reveal><div className="lbl">Delivered</div><h3>Built by Nuroen</h3><p>Nuroen designs, builds and delivers a solution tailored to your systems, policies and approvals, under an agreed engagement.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>How is AI used in lending?</summary><p>AI agents take on the preparation work around a loan: reading application documents, checking eligibility, preparing the financial analysis, drafting the credit memo and watching covenants after disbursement. People keep the credit decision.</p></details>
        <details><summary>Does an AI agent approve loans?</summary><p>No. On Nuroen, credit decisions, limit changes and write-offs wait for the approver you name. The agent prepares the file; a person decides, and that decision is recorded.</p></details>
        <details><summary>Can we start with one part of the lifecycle?</summary><p>Yes. Most teams start with one stage, prove it in a pilot against their own baseline, then extend to the next stage on the same shared record.</p></details>
        <details><summary>How do we get started?</summary><p>Book a workflow demo with one process your team runs today. From there, a proof of concept or proof of technology shows the value in your environment before rollout.</p></details>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">More in Banking &amp; Payments</div><h2 style={{marginTop:14}}>Related solutions</h2></div>
        <div className="sols">
          <Link className="sol" href="/cards-and-payments" data-reveal><h3>Cards &amp; Payments</h3><p>Issuance &amp; onboarding to retention &amp; growth</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/trade-finance" data-reveal><h3>Trade Finance &amp; Working Capital</h3><p>Onboarding &amp; limits to financing &amp; settlement</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/deposits-and-cash-management" data-reveal><h3>Deposits, CASA &amp; Cash Management</h3><p>Account opening to payment operations</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/wealth-and-advisory" data-reveal><h3>Wealth &amp; Advisory</h3><p>Onboarding &amp; profiling to client advisory</p><span className="more">View solution →</span></Link>
        </div>
      </div></section>

      <CtaBand heading="See Lending & Credit on your own process." />
    </>
  )
}
