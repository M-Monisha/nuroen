import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'AI agent demos: Demo Center | Nuroen',
  description: 'Watch Nuroen solutions run, try it free, or book a live demo on your own workflow.',
}

export default function DemoCenter() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Resources / Demo Center</div>
        <div className="lbl" style={{marginBottom:8}}>Demo Center</div>
        <h1>See Nuroen solutions working.</h1>
        <p className="lead">Watch a solution run, or ask for a live demo on your own workflow, with your approvals and record.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">How demos work</div><h2 style={{marginTop:14}}>Three ways to see it.</h2></div>
        <div className="cards3">
          <article data-reveal><h3>Watch</h3><p>Short recorded walkthroughs of solutions and products.</p></article>
          <article data-reveal><h3>Try</h3><p>Start free in Nuroen and build your first agent.</p></article>
          <article data-reveal><h3>Bring your workflow</h3><p>A live session built around one process your team runs today.</p></article>
        </div>
        <div className="ph">Nuroen to supply the list of recorded demos for this page.</div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What happens in a workflow demo?</summary><p>A 30-minute session built around one process your team runs today, showing it with your approvals, freedom levels and the step-by-step record.</p></details>
        <details><summary>Can we try Nuroen ourselves?</summary><p>Yes. Start free from the Pricing page and build your first agent.</p></details>
      </div></section>

      <CtaBand />
    </>
  )
}
