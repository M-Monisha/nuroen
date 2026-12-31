import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'AI in healthcare operations and revenue cycle | Nuroen',
  description: 'Five lifecycle solutions for hospitals and clinics, from booking and admission to coding, billing and denial recovery.',
}

export default function Healthcare() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/solutions">Solutions</Link> / Healthcare</div>
        <div className="lbl" style={{marginBottom:8}}>Healthcare</div>
        <HeroSignature title="Healthcare" backHref="/solutions" backLabel="Back to Solutions" />
        <p className="hero-tagline">Hospital and clinic operations, from booking to billing</p>
        <p className="lead">Five lifecycle solutions for hospitals, clinics, laboratories and the teams that handle claims and revenue.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/consulting">Talk to a consultant</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <figure className="ibanner" data-reveal><Image src="/img/ind_healthcare.jpg" alt="Hospital corridor" loading="lazy" width={1200} height={687} /></figure>
        <div style={{marginTop:46}}><div className="sec-head" data-reveal><div><div className="lbl">Solutions</div><h2 style={{marginTop:14}}>5 lifecycle solutions for healthcare</h2></div><p className="lead">Each solution covers a whole lifecycle, with the agents, controls and approvals it needs.</p></div></div>
        <div className="sols">
          <Link className="sol" href="/outpatient-and-clinic-operations" data-reveal><h3>Outpatient &amp; Clinic Operations</h3><p>Booking, triage, consultation and follow-up</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/inpatient-surgery-and-discharge" data-reveal><h3>Inpatient, Surgery &amp; Discharge</h3><p>Admission, care coordination, billing and recovery</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/diagnostics-lab-and-imaging" data-reveal><h3>Diagnostics, Laboratory &amp; Imaging</h3><p>Scheduling, quality monitoring and reporting</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/hospital-pharmacy" data-reveal><h3>Hospital &amp; Clinic Pharmacy</h3><p>Fulfillment, inventory and refill management</p><span className="more">View solution →</span></Link>
          <Link className="sol" href="/claims-tpa-and-revenue-integrity" data-reveal><h3>Claims, TPA &amp; Revenue Integrity</h3><p>Authorization, coding, billing and denial recovery</p><span className="more">View solution →</span></Link>
        </div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">AI in healthcare operations</div><h2 style={{marginTop:14}}>Where AI agents help hospitals and clinics</h2></div><div className="prose"><p>Much of healthcare's workload is administrative: scheduling, intake, coordination between departments, stock, authorizations, coding and billing. AI agents can take on that work so staff spend more time with patients.</p><p>Nuroen's healthcare solutions focus on operations and revenue, not diagnosis. Clinical decisions, dispensing and report release always stay with qualified staff. Healthcare guardrail packs add precautions for patient information, and you choose where the system runs.</p></div></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">How it works in Healthcare</div><h2 style={{marginTop:14}}>Agents across the lifecycle, people where it matters</h2></div>
        <div className="cards3">
          <article data-reveal><h3>One shared record</h3><p>Every agent in the lifecycle works on the same case, so nothing is re-keyed or lost between teams.</p></article>
          <article data-reveal><h3>Your policies at every step</h3><p>Your rules are checked when an agent acts, and important decisions wait for the right person.</p></article>
          <article data-reveal><h3>Proof for reviewers</h3><p>Every step is recorded with who approved it, ready for internal audit and regulators.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>How is AI used in healthcare operations?</summary><p>For scheduling, intake, care coordination, discharge paperwork, pharmacy stock, authorizations, coding support, billing and denials, with staff approving anything clinical or financial.</p></details>
        <details><summary>Does Nuroen diagnose patients?</summary><p>No. These solutions handle operations and administration. Clinical decisions stay with clinicians.</p></details>
        <details><summary>Is Nuroen HIPAA-certified?</summary><p>Not yet, and no Business Associate Agreement has been signed. Current status is published on the Trust &amp; Security page.</p></details>
        <details><summary>Does Nuroen replace our core systems?</summary><p>No. Nuroen works alongside the systems you already run and connects to them.</p></details>
        <details><summary>How do we get started?</summary><p>Book a workflow demo with one process your team runs today.</p></details>
      </div></section>

      <CtaBand heading="Bring one healthcare workflow." />
    </>
  )
}
