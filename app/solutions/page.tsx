import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Agentic AI solutions by industry | Nuroen',
  description: 'Lifecycle solutions for banking and payments, insurance, healthcare and manufacturing, plus workflows every enterprise runs.',
}

export default function Solutions() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Solutions</div>
        <h1>Agentic AI solutions for every stage of your business lifecycle.</h1>
        <p className="lead">Nuroen starts from how your business runs, not from a list of bots. Each solution covers a whole lifecycle, with many specialised agents working on one shared record, your policies at every step, and a person approving what matters.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/getting-started">How to get started</Link></div>
        <div className="toc2"><Link href="/banking">Banking &amp; Payments</Link><Link href="/insurance">Insurance</Link><Link href="/healthcare">Healthcare</Link><Link href="/manufacturing">Manufacturing</Link><a href="#across">Across industries</a></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">By industry</div><h2 style={{marginTop:14}}>Four industries, twenty lifecycle solutions.</h2></div>
        <div className="igrid four">
          <Link className="icard" href="/banking" data-reveal><figure><Image src="/img/ind_bank.jpg" alt="Classical bank building" loading="lazy" width={1200} height={687}/></figure><div className="ib"><span className="tag">Banking &amp; Payments</span><h3>Connected intelligence across banking product lifecycles.</h3><p>Lending &amp; Credit · Cards &amp; Payments · Trade Finance &amp; Working Capital</p><span className="more">Explore Banking &amp; Payments</span></div></Link>
          <Link className="icard" href="/insurance" data-reveal><figure><Image src="/img/ind_insurance.jpg" alt="Two people reviewing claim documents" loading="lazy" width={1200} height={687}/></figure><div className="ib"><span className="tag">Insurance</span><h3>From quote to claim to renewal, with a person in charge of every decision that matters.</h3><p>Motor &amp; Auto Insurance · Health &amp; Group Benefits · Commercial &amp; Specialty Lines</p><span className="more">Explore Insurance</span></div></Link>
          <Link className="icard" href="/healthcare" data-reveal><figure><Image src="/img/ind_healthcare.jpg" alt="Hospital corridor" loading="lazy" width={1200} height={687}/></figure><div className="ib"><span className="tag">Healthcare</span><h3>Hospital and clinic operations, from booking to billing.</h3><p>Outpatient &amp; Clinic Operations · Inpatient, Surgery &amp; Discharge · Diagnostics, Laboratory &amp; Imaging</p><span className="more">Explore Healthcare</span></div></Link>
          <Link className="icard" href="/manufacturing" data-reveal><figure><Image src="/img/ind_manufacturing.jpg" alt="Industrial robot arm" loading="lazy" width={1200} height={687}/></figure><div className="ib"><span className="tag">Manufacturing</span><h3>From the request for quote to the last part on the line.</h3><p>Engineered &amp; Custom Fasteners · Standard &amp; Branded Fastener Catalog · Smart C-Parts &amp; Point-of-Use Logistics</p><span className="more">Explore Manufacturing</span></div></Link>
        </div>
      </div></section>

      <section className="band mist" id="across"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Across industries</div><h2 style={{marginTop:14}}>Workflows every enterprise runs.</h2></div><p className="lead">Some work looks the same in every industry. These examples show Nuroen on workflows any large company has.</p></div>
        <div className="cards2">
          <article id="it-incident-response" data-reveal><div className="lbl">Example · IT operations</div><h3>IT incident response</h3><p>Agents read the alert, check recent changes, find the likely cause and propose a fix; a person approves before anything restarts. Runs with <Link href="/ops-workbench">Ops Workbench</Link>, Nuroen's workspace for operations teams.</p></article>
          <article id="finance-exceptions" data-reveal><div className="lbl">Example · Finance</div><h3>Finance exceptions &amp; approvals</h3><p>Agents gather the documents behind an exception, check it against policy and route it to the right approver with a recommendation.</p></article>
        </div>
        <div className="ph">Nuroen (Anand) to choose the final 2–3 cross-industry workflows; each will get its own page.</div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">How solutions are built</div><h2 style={{marginTop:14}}>Start with an architecture. Adapt it to your business.</h2></div><p className="lead">Two banks can sell the same loan with different policies, approval chains and systems. So every Nuroen solution starts as a reusable architecture, which you then adapt, alone, with us, or by us.</p></div>
        <div className="cards3">
          <article data-reveal><div className="lbl">Advisory</div><h3>Build with Nuroen</h3><p>Your team builds and adapts the solution on the Nuroen platform, starting from our templates and architectures, with our experts advising.</p></article>
          <article data-reveal><div className="lbl">Co-build</div><h3>Build together</h3><p>Your team and Nuroen's engineers build the solution side by side, so your people own it when it goes live.</p></article>
          <article data-reveal><div className="lbl">Delivered</div><h3>Built by Nuroen</h3><p>Nuroen designs, builds and delivers a solution tailored to your systems, policies and approvals, under an agreed engagement.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What are agentic AI solutions?</summary><p>Solutions where several AI agents carry out connected steps of a business process, such as a loan or a claim, on one shared record, with people approving what matters.</p></details>
        <details><summary>Which industries does Nuroen cover?</summary><p>Banking &amp; Payments, Insurance, Healthcare and Manufacturing, with workflows such as IT incident response that every enterprise runs.</p></details>
        <details><summary>Are these solutions ready to use?</summary><p>Each is a reference architecture you adapt to your policies and systems. Available demos and templates are labelled by maturity in the Solution Accelerators library.</p></details>
      </div></section>

      <CtaBand />
    </>
  )
}
