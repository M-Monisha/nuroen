import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in lot traceability and plant mill operations | Nuroen', description: 'Governed AI agents for raw materials, production, quality and lot traceability.' }
export default function LotTraceability() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/manufacturing">Manufacturing</Link> / Plant Mill, Coating &amp; Lot Traceability</div>
      <div className="lbl" style={{marginBottom:8}}>Plant Mill, Coating &amp; Lot Traceability</div>
      <HeroSignature title="Lot Traceability" backHref="/manufacturing" backLabel="Back to Manufacturing" />
      <p className="hero-tagline">Governed intelligence from raw material to shipped lot</p>
      <p className="lead">From raw material receipt and mill processing through coating, quality testing and lot certification, with a complete, auditable record for every lot you ship.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/manufacturing">Back to Manufacturing</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one lot record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Raw material receipt</h3><p>Mill cert · Incoming QC · Traceability ID</p></div>
        <div><b>02</b><h3>Production &amp; coating</h3><p>Process parameters · Bath control · SPC</p></div>
        <div><b>03</b><h3>Quality testing</h3><p>Dimensional · Mechanical · Surface</p></div>
        <div><b>04</b><h3>Lot release</h3><p>Certificate · Customer sign-off · Shipping</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared lot record</span><span>Quality policy</span><span>QA sign-off</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one traceability or quality workflow." />
  </div>)
}
