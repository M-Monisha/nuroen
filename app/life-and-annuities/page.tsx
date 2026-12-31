import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in life insurance and annuities | Nuroen', description: 'Governed AI agents for application, underwriting, servicing and persistency.' }
export default function LifeAndAnnuities() {
  return (<>
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/insurance">Insurance</Link> / Life, Annuities &amp; Protection</div>
      <div className="lbl" style={{marginBottom:8}}>Life, Annuities &amp; Protection</div>
      <HeroSignature title="Life & Annuities" backHref="/insurance" backLabel="Back to Insurance" />
      <p className="hero-tagline">Governed intelligence from application to persistency</p>
      <p className="lead">From application and medical underwriting through policy servicing, claims and lapse management, with every underwriting decision and claim approval controlled by your team.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/insurance">Back to Insurance</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one policy record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Application &amp; underwriting</h3><p>Intake · Medical · Decision</p></div>
        <div><b>02</b><h3>Policy servicing</h3><p>Changes · Payments · Reinstatement</p></div>
        <div><b>03</b><h3>Claims</h3><p>Verification · Investigation · Settlement</p></div>
        <div><b>04</b><h3>Persistency &amp; lapse</h3><p>Monitoring · Outreach · Retention</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared policy record</span><span>Underwriting rules</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one life or annuities workflow." />
  </>)
}
