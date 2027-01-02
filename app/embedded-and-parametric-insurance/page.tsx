import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in embedded and parametric insurance | Nuroen', description: 'Governed AI agents for event-driven issuance, verification and settlement.' }
export default function EmbeddedAndParametricInsurance() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/insurance">Insurance</Link> / Embedded &amp; Parametric Insurance</div>
      <div className="lbl" style={{marginBottom:8}}>Embedded &amp; Parametric Insurance</div>
      <HeroSignature title="Embedded & Parametric Insurance" backHref="/insurance" backLabel="Back to Insurance" />
      <p className="hero-tagline">Governed intelligence for event-driven cover</p>
      <p className="lead">From event detection and policy issuance through verification and automatic settlement, with override decisions and exception handling always waiting for a named approver.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/insurance">Back to Insurance</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one event record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Issuance</h3><p>Trigger · Quote · Bind</p></div>
        <div><b>02</b><h3>Event monitoring</h3><p>Data feeds · Thresholds · Alerts</p></div>
        <div><b>03</b><h3>Verification</h3><p>Evidence · Policy check · Eligibility</p></div>
        <div><b>04</b><h3>Settlement</h3><p>Payout · Notification · Record</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared event record</span><span>Trigger rules</span><span>Human approval for exceptions</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one embedded or parametric workflow." />
  </div>)
}
