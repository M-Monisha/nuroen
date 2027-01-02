import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in outpatient and clinic operations | Nuroen', description: 'Governed AI agents for booking, triage, consultation and follow-up.' }
export default function OutpatientAndClinicOperations() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/healthcare">Healthcare</Link> / Outpatient &amp; Clinic Operations</div>
      <div className="lbl" style={{marginBottom:8}}>Outpatient &amp; Clinic Operations</div>
      <HeroSignature title="Outpatient & Clinic Operations" backHref="/healthcare" backLabel="Back to Healthcare" />
      <p className="hero-tagline">Governed intelligence from booking to follow-up</p>
      <p className="lead">From appointment booking and pre-visit intake through triage, consultation support and follow-up, with clinical decisions always remaining with qualified staff.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/healthcare">Back to Healthcare</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one patient record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Booking &amp; intake</h3><p>Scheduling · Pre-visit · Insurance</p></div>
        <div><b>02</b><h3>Triage &amp; check-in</h3><p>Vitals · History · Prioritisation</p></div>
        <div><b>03</b><h3>Consultation support</h3><p>Notes · Orders · Referrals</p></div>
        <div><b>04</b><h3>Follow-up</h3><p>Instructions · Results · Recalls</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared patient record</span><span>Clinical policy</span><span>Clinician approval for clinical steps</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one clinic operations workflow." />
  </div>)
}
