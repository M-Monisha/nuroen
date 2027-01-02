import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in hospital and clinic pharmacy | Nuroen', description: 'Governed AI agents for fulfillment, inventory and refill management.' }
export default function HospitalPharmacy() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/healthcare">Healthcare</Link> / Hospital &amp; Clinic Pharmacy</div>
      <div className="lbl" style={{marginBottom:8}}>Hospital &amp; Clinic Pharmacy</div>
      <HeroSignature title="Hospital Pharmacy" backHref="/healthcare" backLabel="Back to Healthcare" />
      <p className="hero-tagline">Governed intelligence from prescription to dispensing</p>
      <p className="lead">From prescription intake and verification through dispensing, inventory management and refill, with dispensing decisions always with qualified pharmacists.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/healthcare">Back to Healthcare</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one prescription record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Prescription intake</h3><p>Verification · Drug interactions · Insurance</p></div>
        <div><b>02</b><h3>Fulfillment</h3><p>Picking · Dispensing · Labelling</p></div>
        <div><b>03</b><h3>Inventory management</h3><p>Stock · Expiry · Procurement</p></div>
        <div><b>04</b><h3>Refill management</h3><p>Reminders · Authorisation · Delivery</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared prescription record</span><span>Clinical policy</span><span>Pharmacist approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one pharmacy operations workflow." />
  </div>)
}
