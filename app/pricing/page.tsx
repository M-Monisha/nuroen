import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'AI agent pricing: plans and credits | Nuroen',
  description: 'Free, Starter, Growth, Max and Enterprise plans, with credit top-ups and 15% off annual billing.',
}

export default function Pricing() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Pricing</div>
        <div className="lbl" style={{marginBottom:8}}>Pricing</div>
        <h1>Plans and credits.</h1>
        <p className="lead">Start free, pay monthly as you grow, or talk to us about Enterprise. Save 15% when you pay annually.</p>
        <div className="ctas" style={{marginTop:30}}><a className="btn solid" href="https://www.nuroen.ai/signup?source=nuroen.com">Start free</a><Link className="btn ghost" href="/contact">Book a workflow demo</Link></div>
      </div></section>

      <section className="band" id="trial"><div className="wrap">
        <div className="plans">
          <article data-reveal><div className="lbl">Free</div><div className="price">$0<small></small></div><ul><li>1,500 trial credits</li><li>5 agents · 1 seat</li><li>Hard stop at limit</li><li>No top-ups</li></ul><a className="btn solid" href="https://www.nuroen.ai/signup?source=nuroen.com">Start free</a></article>
          <article data-reveal><div className="lbl">Starter</div><div className="price">$15<small>/mo</small></div><ul><li>5,000 credits / month</li><li>20 agents · 1 seat</li><li>Top-ups on</li></ul><a className="btn ghost" href="https://www.nuroen.ai/signup?source=nuroen.com">Choose Starter</a></article>
          <article className="hl" data-reveal><div className="lbl">Growth</div><div className="price">$49<small>/mo</small></div><ul><li>20,000 credits / month</li><li>50 agents · 3 seats</li><li>Team collaboration</li><li>Multi-agent orchestration</li></ul><a className="btn solid" href="https://www.nuroen.ai/signup?source=nuroen.com">Choose Growth</a></article>
          <article data-reveal><div className="lbl">Max</div><div className="price">$199<small>/mo</small></div><ul><li>90,000 credits / month</li><li>100 agents · 10 seats</li><li>Top-ups on</li><li>Priority routing</li></ul><a className="btn ghost" href="https://www.nuroen.ai/signup?source=nuroen.com">Choose Max</a></article>
          <article data-reveal id="enterprise"><div className="lbl">Enterprise</div><div className="price">Custom<small></small></div><ul><li>Custom credits</li><li>Unlimited agents</li><li>Bring your own models and providers</li><li>On-premises · SSO · SLA per contract</li><li>Icarus Voice: talk, phone, live assist</li></ul><Link className="btn solid" href="/contact">Talk to sales</Link></article>
        </div>
        <div className="ph">Plans and prices as shown in the Nuroen app, December 2026, in US dollars. Nuroen to confirm before launch.</div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Credit top-ups</div><h2 style={{marginTop:14}}>Need more credits? Top up any time.</h2></div>
        <div className="tblbox" data-reveal><table className="tbl"><thead><tr><th>Top-up</th><th>Credits</th><th>Price</th></tr></thead><tbody><tr><td>Small</td><td>4,000</td><td>$10</td></tr><tr><td>Medium</td><td>18,000</td><td>$40</td></tr><tr><td>Large</td><td>75,000</td><td>$150</td></tr></tbody></table></div>
        <p className="lead" style={{marginTop:18,fontSize:15}}>Credits are used each time an agent runs. You can set warning and blocking limits, a monthly budget and a limit for each agent.</p>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>How does AI agent pricing work at Nuroen?</summary><p>Plans include a monthly allowance of credits. Credits are used each time an agent runs. You can top up any time, and set warning limits, a monthly budget and a limit for each agent.</p></details>
        <details><summary>Is there a free plan?</summary><p>Yes. The Free plan includes 1,500 trial credits, 5 agents and 1 seat, with a hard stop at the limit.</p></details>
        <details><summary>Is there a discount for annual billing?</summary><p>Yes, 15% when you pay annually.</p></details>
        <details><summary>What does Enterprise add?</summary><p>Custom credits, unlimited agents, your own models and providers, on-premises deployment, single sign-on, a contractual SLA and Icarus Voice.</p></details>
      </div></section>

      <CtaBand />
    </>
  )
}
