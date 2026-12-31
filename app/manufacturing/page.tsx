import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'AI in manufacturing: fasteners, C-parts and traceability | Nuroen',
  description: 'Five lifecycle solutions from RFQ and tooling to replenishment, assembly and lot traceability.',
}

export default function Manufacturing() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/solutions">Solutions</Link> / Manufacturing</div>
        <div className="lbl" style={{marginBottom:8}}>Manufacturing</div>
        <HeroSignature title="Manufacturing" backHref="/solutions" backLabel="Back to Solutions" />
        <p className="hero-tagline">From the request for quote to the last part on the line</p>
        <p className="lead">Five lifecycle solutions built around fasteners and C-parts: engineered parts, catalog orders, replenishment, assembly and traceability.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/consulting">Talk to a consultant</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <figure className="ibanner" data-reveal><Image src="/img/ind_manufacturing.jpg" alt="Industrial robot arm on a factory production line" loading="lazy" width={1200} height={687} /></figure>
        <div style={{marginTop:46}}><div className="sec-head" data-reveal><div><div className="lbl">Solutions</div><h2 style={{marginTop:14}}>5 lifecycle solutions for manufacturing</h2></div><p className="lead">Each solution covers a whole lifecycle, with the agents, controls and approvals it needs.</p></div></div>
        <div className="sols">
          <Link className="sol" href="/engineered-fasteners" data-reveal><h3>Engineered &amp; Custom Fasteners</h3><p>RFQ, feasibility, tooling and qualification</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/fastener-catalog" data-reveal><h3>Standard &amp; Branded Fastener Catalog</h3><p>Part matching, availability and order execution</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/c-parts-logistics" data-reveal><h3>Smart C-Parts &amp; Point-of-Use Logistics</h3><p>Consumption, replenishment and supplier management</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/smart-assembly" data-reveal><h3>Smart Assembly &amp; Joint Integrity</h3><p>Assembly monitoring, fault diagnosis and process tuning</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/lot-traceability" data-reveal><h3>Plant Mill, Coating &amp; Lot Traceability</h3><p>Raw materials, production, quality and traceability</p><span className="more">View solution →</span></Link>
        </div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">AI in manufacturing</div><h2 style={{marginTop:14}}>Where AI agents help manufacturers and distributors</h2></div><div className="prose"><p>In manufacturing, small parts and small delays add up: an RFQ that waits a week, a missing box of screws that stops a line, a lot certificate that can't be found during an audit. Nuroen's manufacturing solutions are built around fasteners and C-parts, from quoting custom parts to tracing every lot shipped.</p><p>Agents read drawings, orders, bin data, tool results and certificates, and keep one record per RFQ, order or lot. Engineers and quality staff approve quotes, process changes and releases.</p></div></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">How it works in Manufacturing</div><h2 style={{marginTop:14}}>Agents across the lifecycle, people where it matters</h2></div>
        <div className="cards3">
          <article data-reveal><h3>One shared record</h3><p>Every agent in the lifecycle works on the same case, so nothing is re-keyed or lost between teams.</p></article>
          <article data-reveal><h3>Your policies at every step</h3><p>Your rules are checked when an agent acts, and important decisions wait for the right person.</p></article>
          <article data-reveal><h3>Proof for reviewers</h3><p>Every step is recorded with who approved it, ready for internal audit and regulators.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>How is AI used in manufacturing?</summary><p>For RFQ intake and quoting, part matching, inventory replenishment, assembly monitoring and lot traceability, with engineers and quality staff approving changes and releases.</p></details>
        <details><summary>Why start with fasteners and C-parts?</summary><p>They are high-volume, document-heavy and critical to production, so preparation work and stock control give quick, measurable results.</p></details>
        <details><summary>Does it connect to our ERP and MES?</summary><p>Yes, through Nuroen connectors. Which systems, and how, is set during solution design.</p></details>
        <details><summary>How do we get started?</summary><p>Book a workflow demo with one process your team runs today.</p></details>
      </div></section>

      <CtaBand heading="Bring one manufacturing workflow." />
    </>
  )
}
