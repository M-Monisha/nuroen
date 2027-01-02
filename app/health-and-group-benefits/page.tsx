import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in health and group benefits insurance | Nuroen', description: 'Governed AI agents for eligibility, authorization, claims and utilization management.' }
export default function HealthAndGroupBenefits() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/insurance">Insurance</Link> / Health &amp; Group Benefits</div>
      <div className="lbl" style={{marginBottom:8}}>Health &amp; Group Benefits</div>
      <HeroSignature title="Health & Group Benefits" backHref="/insurance" backLabel="Back to Insurance" />
      <p className="hero-tagline">Governed intelligence across the member lifecycle</p>
      <p className="lead">From eligibility and enrollment through prior authorizations, claims adjudication and utilization management, with clinical and financial decisions always controlled by your team.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/insurance">Back to Insurance</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one member record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Eligibility &amp; enrollment</h3><p>Verification · Benefits · Cards</p></div>
        <div><b>02</b><h3>Prior authorization</h3><p>Clinical review · Approval · Notification</p></div>
        <div><b>03</b><h3>Claims adjudication</h3><p>Processing · Coordination · Payment</p></div>
        <div><b>04</b><h3>Utilization management</h3><p>Case management · Analytics · Appeals</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared member record</span><span>Clinical policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one health and group benefits workflow." />
  </div>)
}
