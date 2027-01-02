import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI in C-parts and point-of-use logistics | Nuroen', description: 'Governed AI agents for consumption tracking, replenishment and supplier management.' }
export default function CPartsLogistics() {
  return (<div data-cs-scope="solutions-legacy">
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/manufacturing">Manufacturing</Link> / Smart C-Parts &amp; Point-of-Use Logistics</div>
      <div className="lbl" style={{marginBottom:8}}>Smart C-Parts &amp; Point-of-Use Logistics</div>
      <HeroSignature title="Smart C-Parts & Point-of-Use Logistics" backHref="/manufacturing" backLabel="Back to Manufacturing" />
      <p className="hero-tagline">Governed intelligence from bin to order</p>
      <p className="lead">From consumption sensing and stock monitoring through automatic replenishment, supplier management and goods receipt, with purchase orders and supplier changes waiting for approval.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/manufacturing">Back to Manufacturing</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one replenishment record</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Consumption sensing</h3><p>Bin weight · RFID · Usage data</p></div>
        <div><b>02</b><h3>Replenishment trigger</h3><p>Min/max · Lead time · Forecast</p></div>
        <div><b>03</b><h3>Supplier management</h3><p>PO generation · Delivery tracking · SLA</p></div>
        <div><b>04</b><h3>Goods receipt</h3><p>Inspection · Stock update · Invoice</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared replenishment record</span><span>Procurement policy</span><span>Buyer approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one C-parts or replenishment workflow." />
  </div>)
}
