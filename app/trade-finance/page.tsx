import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in trade finance and working capital | Nuroen', description: 'Governed AI agents for trade execution, compliance and financing.' }
export default function TradeFinance() {
  return (<>
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/banking">Banking &amp; Payments</Link> / Trade Finance &amp; Working Capital</div>
      <div className="lbl" style={{marginBottom:8}}>Trade Finance &amp; Working Capital</div>
      <HeroSignature title="Trade Finance & Working Capital" backHref="/banking" backLabel="Back to Banking & Payments" />
      <p className="hero-tagline">Governed agents for trade and working capital</p>
      <p className="lead">Trade finance runs on documents: letters of credit, invoices, bills of lading and certificates that must agree with each other and with the rules. Nuroen agents read and compare them, run the checks your compliance team requires and prepare each transaction for a decision.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/banking">Back to Banking &amp; Payments</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one trade transaction state</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Onboarding &amp; limits</h3><p>Client · Facility · Limits</p></div>
        <div><b>02</b><h3>Trade execution</h3><p>Documents · Discrepancies · Instruments</p></div>
        <div><b>03</b><h3>Compliance &amp; screening</h3><p>Sanctions · Red flags · Evidence</p></div>
        <div><b>04</b><h3>Financing &amp; settlement</h3><p>Invoices · Financing · Settlement</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared trade transaction state</span><span>Policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one trade finance workflow." />
  </>)
}
