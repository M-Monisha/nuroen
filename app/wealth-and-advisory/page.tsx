import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
export const metadata: Metadata = { title: 'AI for wealth and advisory operations | Nuroen', description: 'Governed AI agents for suitability, portfolio monitoring and client advisory.' }
export default function WealthAndAdvisory() {
  return (<>
    <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link> / <Link href="/banking">Banking &amp; Payments</Link> / Wealth &amp; Advisory</div>
      <div className="lbl" style={{marginBottom:8}}>Wealth &amp; Advisory</div>
      <HeroSignature title="Wealth & Advisory" backHref="/banking" backLabel="Back to Banking & Payments" />
      <p className="hero-tagline">Governed wealth and advisory operations</p>
      <p className="lead">Advisors spend much of their time on preparation: suitability paperwork, portfolio checks and meeting notes. Nuroen agents do that preparation under your firm's rules, so advisors spend more time with clients and every recommendation stays theirs.</p>
      <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request a solution demo</Link><Link className="btn ghost" href="/banking">Back to Banking &amp; Payments</Link></div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head" data-reveal><div className="lbl">Lifecycle coverage</div><h2 style={{marginTop:14}}>Four stages, one client state</h2></div>
      <div className="life" data-reveal>
        <div><b>01</b><h3>Onboarding &amp; profiling</h3><p>KYC · Risk profile · Goals</p></div>
        <div><b>02</b><h3>Suitability</h3><p>Products · Rules · Records</p></div>
        <div><b>03</b><h3>Portfolio monitoring</h3><p>Drift · Limits · Events</p></div>
        <div><b>04</b><h3>Client advisory</h3><p>Reviews · Notes · Follow-ups</p></div>
      </div>
      <div className="shared" data-reveal><span>Shared client state</span><span>Policy</span><span>Human approval</span><span>Powered by the Nuroen platform</span></div>
    </div></section>
    <CtaBand heading="Bring one wealth and advisory workflow." />
  </>)
}
