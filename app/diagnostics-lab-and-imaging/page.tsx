import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in diagnostics, laboratory and imaging | Nuroen', description: 'Governed AI agents for scheduling, quality monitoring and reporting.' }
export default function DiagnosticsLabAndImaging() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/healthcare">Healthcare</Link> / Diagnostics, Laboratory &amp; Imaging</div>
      <div className="lbl" style={{marginBottom:8}}>Diagnostics, Laboratory &amp; Imaging</div>
      <HeroSignature title="Diagnostics, Laboratory & Imaging" backHref="/healthcare" backLabel="Back to Healthcare" />
      <p className="hero-tagline">Governed intelligence from order to report</p>
      <p className="lead">From test ordering and scheduling through sample tracking, quality monitoring and report release, with result interpretation and report sign-off always with qualified staff.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/healthcare">Back to Healthcare</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one test record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Order &amp; scheduling</h3><p>Requests · Prioritisation · Booking</p></div>
        <div><b>02</b><h3>Sample management</h3><p>Collection · Tracking · Chain of custody</p></div>
        <div><b>03</b><h3>Quality monitoring</h3><p>QC checks · Flags · Escalation</p></div>
        <div><b>04</b><h3>Reporting</h3><p>Results · Clinician review · Release</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared test record</span><span>Laboratory policy</span><span>Clinician sign-off</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one diagnostics or lab workflow." />
  </div>)
}
