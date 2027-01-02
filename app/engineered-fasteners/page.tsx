import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in engineered and custom fasteners | Nuroen', description: 'Governed AI agents for RFQ, feasibility, tooling and qualification.' }
export default function EngineeredFasteners() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/manufacturing">Manufacturing</Link> / Engineered &amp; Custom Fasteners</div>
      <div className="lbl" style={{marginBottom:8}}>Engineered &amp; Custom Fasteners</div>
      <HeroSignature title="Engineered & Custom Fasteners" backHref="/manufacturing" backLabel="Back to Manufacturing" />
      <p className="hero-tagline">Governed intelligence from RFQ to qualified part</p>
      <p className="lead">From request for quote and drawing intake through feasibility, tooling, production and qualification, with engineering approvals at every stage that carries quality or cost risk.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/manufacturing">Back to Manufacturing</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one RFQ record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>RFQ &amp; feasibility</h3><p>Drawing · Spec · Manufacturability</p></div>
        <div><b>02</b><h3>Tooling &amp; setup</h3><p>Tool design · Procurement · First article</p></div>
        <div><b>03</b><h3>Production</h3><p>Scheduling · Quality · Traceability</p></div>
        <div><b>04</b><h3>Qualification</h3><p>Testing · Approval · Delivery</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared RFQ record</span><span>Engineering policy</span><span>Engineer approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one engineered fasteners workflow." />
  </div>)
}
