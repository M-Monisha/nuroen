import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in deposits, CASA and cash management | Nuroen', description: 'Governed AI agents across the deposits and cash management lifecycle.' }
export default function DepositsAndCashManagement() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/banking">Banking &amp; Payments</Link> / Deposits, CASA &amp; Cash Management</div>
      <div className="lbl" style={{marginBottom:8}}>Deposits, CASA &amp; Cash Management</div>
      <HeroSignature title="Deposits & Cash Management" backHref="/banking" backLabel="Back to Banking & Payments" />
      <p className="hero-tagline">Connected intelligence across the account lifecycle</p>
      <p className="lead">From account opening and KYC to liquidity management and payment operations, with every significant action approved by the right person.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/banking">Back to Banking &amp; Payments</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one account state</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Account opening</h3><p>KYC · Product selection · Activation</p></div>
        <div><b>02</b><h3>Account servicing</h3><p>Maintenance · Alerts · Statements</p></div>
        <div><b>03</b><h3>Liquidity management</h3><p>Cash positioning · Sweeps · Forecasting</p></div>
        <div><b>04</b><h3>Payment operations</h3><p>Processing · Exceptions · Reconciliation</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared account state</span><span>Policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one deposits or cash management workflow." />
  </div>)
}
