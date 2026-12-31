import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Icarus Voice: AI voice agents for the enterprise | Nuroen',
  description: 'Governed voice agents for talk, phone and live assist, included in the Nuroen Enterprise plan.',
}

export default function IcarusVoice() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Platform / Icarus Voice</div>
        <div className="lbl" style={{ marginBottom: 8 }}>Icarus Voice</div>
        <h1>AI voice agents for the enterprise</h1>
        <p className="lead">Voice agents your customers and teams can talk to, on calls, on the phone line and as live assistance for your staff, with the same approvals, rules and record as every Nuroen agent.</p>
        <div style={{ marginTop: 18 }}><span className="badge">New</span></div>
        <div className="ctas" style={{ marginTop: 30 }}><Link className="btn solid" href="/contact">Book a workflow demo</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Where it fits</div><h2 style={{ marginTop: 14 }}>Talk, phone and live assist</h2></div><p className="lead">Icarus Voice is included in the Nuroen Enterprise plan.</p></div>
        <div className="cards3">
          <article data-reveal><h3>Talk</h3><p>Conversational voice agents for customers and employees.</p></article>
          <article data-reveal><h3>Phone</h3><p>Agents that answer and handle calls on your phone lines.</p></article>
          <article data-reveal><h3>Live assist</h3><p>Help for your people while they are on a call.</p></article>
        </div>
        <div className="ph">Nuroen to confirm languages, channels, integrations and availability.</div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">AI voice agents</div><h2 style={{ marginTop: 14 }}>What an enterprise AI voice agent should do, and what it must not</h2></div><div className="prose"><p>An AI voice agent talks with customers or employees by phone or in an app: it answers questions, collects information and completes simple tasks. For banks, insurers and hospitals, the hard part is not the voice; it is control. A voice agent needs the same rules, approvals and records as any other agent that acts for your company.</p><p>Icarus Voice runs on the Nuroen platform, so every conversation follows your policies, hands over to a person where you require it, and is recorded. It is included in the Enterprise plan.</p></div></div>
      </div></section>

      <section className="band" id="faq"><div className="wrap faq">
        <div className="head" style={{ marginBottom: 30 }}><div className="lbl">FAQ</div><h2 style={{ marginTop: 14 }}>Frequently asked questions</h2></div>
        <details><summary>What is an AI voice agent?</summary><p>Software that holds spoken conversations with people, over the phone or in an app, and can take actions such as looking up information or starting a request.</p></details>
        <details><summary>Can a voice agent hand over to a person?</summary><p>Yes. Hand-over rules are part of the agent's governance, like approvals for any other agent.</p></details>
        <details><summary>Which languages and channels are supported?</summary><p>Nuroen will confirm languages, channels and integrations before launch.</p></details>
      </div></section>

      <CtaBand heading="Hear Icarus Voice on your own use case." />
    </>
  )
}
