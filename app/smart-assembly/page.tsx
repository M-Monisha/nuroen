import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in smart assembly and joint integrity | Nuroen', description: 'Governed AI agents for assembly monitoring, fault diagnosis and process tuning.' }
export default function SmartAssembly() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/manufacturing">Manufacturing</Link> / Smart Assembly &amp; Joint Integrity</div>
      <div className="lbl" style={{marginBottom:8}}>Smart Assembly &amp; Joint Integrity</div>
      <HeroSignature title="Smart Assembly" backHref="/manufacturing" backLabel="Back to Manufacturing" />
      <p className="hero-tagline">Governed intelligence from torque to sign-off</p>
      <p className="lead">From tool data capture and joint monitoring through fault diagnosis, process adjustment and sign-off, with every process change and non-conformance requiring engineer approval.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/manufacturing">Back to Manufacturing</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one assembly record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Tool data capture</h3><p>Torque · Angle · Traceability</p></div>
        <div><b>02</b><h3>Joint monitoring</h3><p>Pass/fail · Trend · Alerts</p></div>
        <div><b>03</b><h3>Fault diagnosis</h3><p>Root cause · Rework · NCR</p></div>
        <div><b>04</b><h3>Process tuning</h3><p>Parameter change · Approval · Record</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared assembly record</span><span>Quality policy</span><span>Engineer approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one assembly or quality workflow." />
  </div>)
}
