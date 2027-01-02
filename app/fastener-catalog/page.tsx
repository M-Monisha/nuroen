import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in standard fastener catalog operations | Nuroen', description: 'Governed AI agents for part matching, availability and order execution.' }
export default function FastenerCatalog() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/manufacturing">Manufacturing</Link> / Standard &amp; Branded Fastener Catalog</div>
      <div className="lbl" style={{marginBottom:8}}>Standard &amp; Branded Fastener Catalog</div>
      <HeroSignature title="Standard & Branded Fastener Catalog" backHref="/manufacturing" backLabel="Back to Manufacturing" />
      <p className="hero-tagline">Governed intelligence from part inquiry to delivery</p>
      <p className="lead">From part matching and availability checks through order execution, delivery tracking and returns, with procurement approvals at the thresholds you set.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/manufacturing">Back to Manufacturing</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one order record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Part matching</h3><p>Search · Cross-reference · Selection</p></div>
        <div><b>02</b><h3>Availability &amp; pricing</h3><p>Stock check · Lead time · Quote</p></div>
        <div><b>03</b><h3>Order execution</h3><p>Approval · Purchase order · Confirmation</p></div>
        <div><b>04</b><h3>Delivery &amp; returns</h3><p>Tracking · Receipt · Returns</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared order record</span><span>Procurement policy</span><span>Buyer approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one catalog ordering workflow." />
  </div>)
}
