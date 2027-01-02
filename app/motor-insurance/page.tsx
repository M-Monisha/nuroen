import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in motor and auto insurance | Nuroen', description: 'Governed AI agents for motor insurance: quote, bind, claims, recovery and renewal.' }
export default function MotorInsurance() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/insurance">Insurance</Link> / Motor &amp; Auto Insurance</div>
      <div className="lbl" style={{marginBottom:8}}>Motor &amp; Auto Insurance</div>
      <HeroSignature title="Motor & Auto Insurance" backHref="/insurance" backLabel="Back to Insurance" />
      <p className="hero-tagline">Governed intelligence from quote to renewal</p>
      <p className="lead">From quote and bind through claims handling to renewal, with every payout and coverage decision waiting for a named approver.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/insurance">Back to Insurance</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one policy record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Quote &amp; bind</h3><p>Risk scoring · Premium · Issuance</p></div>
        <div><b>02</b><h3>Claims intake</h3><p>FNOL · Evidence · Triage</p></div>
        <div><b>03</b><h3>Claims settlement</h3><p>Assessment · Payout · Recovery</p></div>
        <div><b>04</b><h3>Renewal &amp; retention</h3><p>Re-pricing · Outreach · Lapse</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared policy record</span><span>Policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one motor insurance workflow." />
  </div>)
}
