import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'AI in banking and payments: lending, cards, trade | Nuroen',
  description: 'Five lifecycle solutions for banks and payment companies, with fraud, credit and compliance steps governed end to end.',
}

export default function Banking() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/solutions">Solutions</Link> / Banking &amp; Payments</div>
        <div className="lbl" style={{marginBottom:8}}>Banking &amp; Payments</div>
        <HeroSignature title="Banking & Payments" backHref="/solutions" backLabel="Back to Solutions" />
        <p className="hero-tagline">Connected intelligence across banking product lifecycles</p>
        <p className="lead">Five lifecycle solutions for banks, lenders and payment companies, from the first application to collections and retention.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/consulting">Talk to a consultant</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <figure className="ibanner" data-reveal><Image src="/img/ind_bank.jpg" alt="Classical bank building" loading="lazy" width={1200} height={687} /></figure>
        <div style={{marginTop:46}}><div className="sec-head" data-reveal><div><div className="lbl">Solutions</div><h2 style={{marginTop:14}}>5 lifecycle solutions for banking and payments</h2></div><p className="lead">Each solution covers a whole lifecycle, with the agents, controls and approvals it needs.</p></div></div>
        <div className="sols">
          <Link className="sol" href="/lending-and-credit" data-reveal><h3>Lending &amp; Credit</h3><p>Origination, underwriting, servicing and collections</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/cards-and-payments" data-reveal><h3>Cards &amp; Payments</h3><p>Issuance, disputes, settlement and retention</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/trade-finance" data-reveal><h3>Trade Finance &amp; Working Capital</h3><p>Trade execution, compliance and financing</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/deposits-and-cash-management" data-reveal><h3>Deposits, CASA &amp; Cash Management</h3><p>Account lifecycle, liquidity and payment operations</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/wealth-and-advisory" data-reveal><h3>Wealth &amp; Advisory</h3><p>Suitability, portfolio monitoring and client advisory</p><span className="more">View solution →</span></Link>
        </div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">AI in banking</div><h2 style={{marginTop:14}}>Where AI agents help banks and payment companies</h2></div><div className="prose"><p>Most banking work is preparation: reading documents, checking them against policy, reconciling records and assembling a case for someone to decide. That is where AI agents help most. On Nuroen, specialised agents do that preparation across the whole product lifecycle, from the first application to collections, and every decision that carries credit, fraud or compliance risk waits for the person you name.</p><p>Because the agents share one record per customer or product, a lending file or a card dispute keeps its full history as it moves between teams. Your auditors and regulators can see what each agent did and who approved it.</p></div></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">How it works in Banking &amp; Payments</div><h2 style={{marginTop:14}}>Agents across the lifecycle, people where it matters</h2></div>
        <div className="cards3">
          <article data-reveal><h3>One shared record</h3><p>Every agent in the lifecycle works on the same case, so nothing is re-keyed or lost between teams.</p></article>
          <article data-reveal><h3>Your policies at every step</h3><p>Your rules are checked when an agent acts, and important decisions wait for the right person.</p></article>
          <article data-reveal><h3>Proof for reviewers</h3><p>Every step is recorded with who approved it, ready for internal audit and regulators.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>How is AI used in banking?</summary><p>AI agents take on preparation and monitoring work: document checks, eligibility, credit memos, dispute evidence, reconciliation and alerts. People keep the decisions on credit, fraud and compliance.</p></details>
        <details><summary>Is agentic AI safe for a regulated bank?</summary><p>It can be, when agents run inside your rules. Nuroen checks your policies at the moment an agent acts, stops for human approval on the steps you choose, records every step, and can run in your own cloud or on your own servers.</p></details>
        <details><summary>Which banking products does Nuroen cover?</summary><p>Five lifecycle solutions: Lending &amp; Credit, Cards &amp; Payments, Trade Finance &amp; Working Capital, Deposits, CASA &amp; Cash Management, and Wealth &amp; Advisory.</p></details>
        <details><summary>Does Nuroen replace our core systems?</summary><p>No. Nuroen works alongside the systems you already run and connects to them. It adds governed agents across them rather than replacing them.</p></details>
        <details><summary>How do we get started?</summary><p>Book a workflow demo with one process your team runs today. From there, a proof of concept or proof of technology shows the value in your environment before rollout.</p></details>
      </div></section>

      <CtaBand heading="Bring one banking and payments workflow." />
    </>
  )
}
