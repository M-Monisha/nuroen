import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in inpatient, surgery and discharge | Nuroen', description: 'Governed AI agents for admission, care coordination, billing and recovery.' }
export default function InpatientSurgeryAndDischarge() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/healthcare">Healthcare</Link> / Inpatient, Surgery &amp; Discharge</div>
      <div className="lbl" style={{marginBottom:8}}>Inpatient, Surgery &amp; Discharge</div>
      <HeroSignature title="Inpatient, Surgery & Discharge" backHref="/healthcare" backLabel="Back to Healthcare" />
      <p className="hero-tagline">Governed intelligence from admission to billing</p>
      <p className="lead">From admission and surgical scheduling through care coordination, discharge planning and billing, with every clinical and financial decision controlled by qualified staff.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/healthcare">Back to Healthcare</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one inpatient record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Admission</h3><p>Pre-auth · Bed management · Intake</p></div>
        <div><b>02</b><h3>Care coordination</h3><p>Orders · Consults · Monitoring</p></div>
        <div><b>03</b><h3>Discharge planning</h3><p>Instructions · Follow-up · Transfer</p></div>
        <div><b>04</b><h3>Billing &amp; recovery</h3><p>Coding · Claims · Denials</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared inpatient record</span><span>Clinical &amp; financial policy</span><span>Clinician approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one inpatient operations workflow." />
  </div>)
}
