import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in cards and payments | Nuroen', description: 'Governed AI agents across the cards and payments lifecycle.' }
export default function CardsAndPayments() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/banking">Banking &amp; Payments</Link> / Cards &amp; Payments</div>
      <div className="lbl" style={{marginBottom:8}}>Cards &amp; Payments</div>
      <HeroSignature title="Cards & Payments" backHref="/banking" backLabel="Back to Banking & Payments" />
      <p className="hero-tagline">Governed intelligence across the card lifecycle</p>
      <p className="lead">From issuance and onboarding to disputes, settlement and retention, with fraud and compliance decisions always waiting for a person.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/banking">Back to Banking &amp; Payments</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="sec-head" data-reveal><div><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one card state</h2></div><p className="lead">Each stage has a specialised agent working on the same record.</p></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Issuance &amp; onboarding</h3><p>KYC · Credit limit · Card activation</p></div>
        <div><b>02</b><h3>Transactions &amp; fraud</h3><p>Monitoring · Alerts · Decline handling</p></div>
        <div><b>03</b><h3>Disputes &amp; chargebacks</h3><p>Evidence · Resolution · Settlement</p></div>
        <div><b>04</b><h3>Retention &amp; growth</h3><p>Limit reviews · Offers · Attrition</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared card state</span><span>Policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <section className="band mist" id="faq"><div className="wrap faq">
      <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
      <details><summary>How do AI agents help with card disputes?</summary><p>Agents gather the evidence, check it against your dispute policy and prepare a resolution recommendation. A person approves chargebacks above your threshold.</p></details>
      <details><summary>Can an agent flag fraud automatically?</summary><p>Agents flag and can block within your rules; decisions above the risk threshold wait for a named approver.</p></details>
    </div></section>
    <CtaBand heading="Bring one cards and payments workflow." />
  </div>)
}
