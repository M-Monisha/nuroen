import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in claims, TPA and revenue integrity | Nuroen', description: 'Governed AI agents for authorization, coding, billing and denial recovery.' }
export default function ClaimsTpaAndRevenueIntegrity() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/healthcare">Healthcare</Link> / Claims, TPA &amp; Revenue Integrity</div>
      <div className="lbl" style={{marginBottom:8}}>Claims, TPA &amp; Revenue Integrity</div>
      <HeroSignature title="Claims, TPA & Revenue Integrity" backHref="/healthcare" backLabel="Back to Healthcare" />
      <p className="hero-tagline">Governed intelligence across the revenue cycle</p>
      <p className="lead">From prior authorization and coding through claims submission, denial management and revenue integrity, with every financial decision approved by the right person.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/healthcare">Back to Healthcare</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one revenue record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Authorization</h3><p>Prior auth · Eligibility · Coverage</p></div>
        <div><b>02</b><h3>Coding &amp; documentation</h3><p>ICD · CPT · Compliance</p></div>
        <div><b>03</b><h3>Claims submission</h3><p>Scrubbing · Submission · Tracking</p></div>
        <div><b>04</b><h3>Denial &amp; recovery</h3><p>Appeals · Corrections · Analytics</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared revenue record</span><span>Billing policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one revenue cycle workflow." />
  </div>)
}
