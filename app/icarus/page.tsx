import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'ICARUS: the intelligence and model layer | Nuroen',
  description: 'ICARUS turns plain-English instructions into step-by-step workflows and picks the right AI model for each task.',
}

export default function Icarus() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Platform / ICARUS</div>
        <div className="lbl" style={{marginBottom:8}}>ICARUS</div>
        <HeroSignature title="ICARUS" backHref="/platform" backLabel="Back to Platform" />
        <p className="hero-tagline">The intelligence and model layer</p>
        <p className="lead">ICARUS is the engine inside Nuroen. It turns plain-English instructions into step-by-step workflows and picks the right AI model for each task.</p>
        <div style={{marginTop:18}}><span className="badge soft">Status to be confirmed</span></div>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="ph">Nuroen to confirm whether ICARUS is presented as a product or as part of the platform, and to supply one paragraph on how it works and which models it supports. Enterprise customers can bring their own models and providers (see Pricing).</div>
      </div></section>

      <CtaBand />
    </>
  )
}
