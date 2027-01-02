import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in commercial and specialty insurance | Nuroen', description: 'Governed AI agents for risk engineering, underwriting and complex claims.' }
export default function CommercialAndSpecialtyInsurance() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/insurance">Insurance</Link> / Commercial &amp; Specialty Lines</div>
      <div className="lbl" style={{marginBottom:8}}>Commercial &amp; Specialty Lines</div>
      <HeroSignature title="Commercial & Specialty Lines" backHref="/insurance" backLabel="Back to Insurance" />
      <p className="hero-tagline">Governed intelligence for complex risk</p>
      <p className="lead">From risk engineering and submission intake through underwriting, complex claims and treaty management, with every coverage and limit decision requiring a named underwriter's approval.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/insurance">Back to Insurance</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one risk record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Risk engineering</h3><p>Survey · Scoring · Appetite</p></div>
        <div><b>02</b><h3>Underwriting</h3><p>Submission · Pricing · Bind</p></div>
        <div><b>03</b><h3>Complex claims</h3><p>Investigation · Experts · Settlement</p></div>
        <div><b>04</b><h3>Renewal &amp; treaty</h3><p>Re-pricing · Reinsurance · Portfolio</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared risk record</span><span>Underwriting policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one commercial or specialty workflow." />
  </div>)
}
