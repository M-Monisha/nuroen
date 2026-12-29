import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Book a workflow demo | Nuroen',
  description: 'Bring one workflow and see it run under your rules, with approvals and a full record.',
}

export default function Contact() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Contact</div>
        <h1>Bring one workflow. We'll show you how it runs under your rules.</h1>
        <p className="lead">Tell us the process you have in mind. We'll come prepared to show it with your approvals, freedom levels and record.</p>
      </div></section>

      <section className="band mist"><div className="wrap demo">
        <div data-reveal>
          <div className="lbl">What happens next</div>
          <ul className="pts">
            <li><b>1. Tell us the workflow.</b> One process your team runs today.</li>
            <li><b>2. Pick a time.</b> A 30-minute session with someone who understands your industry.</li>
            <li><b>3. See it under your rules.</b> Approvals, freedom levels and the step-by-step record, in practice.</li>
          </ul>
          <div className="ph">Calendar booking will be embedded here at launch.</div>
          <div className="chan">
            <div><b>Sales</b><a href="mailto:sales@nuroen.ai">sales@nuroen.ai</a></div>
            <div><b>General &amp; careers</b><a href="mailto:contact@nuroen.ai">contact@nuroen.ai</a></div>
            <div><b>Security</b><a href="mailto:security@nuroen.ai">security@nuroen.ai</a><small>Acknowledged within 3 business days</small></div>
          </div>
        </div>
        <form data-form noValidate data-reveal>
          <label>Full name<input name="name" data-name="your name" autoComplete="name" required /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Company<input name="company" data-name="your company" autoComplete="organization" required /></label>
          <label>Role<input name="role" autoComplete="organization-title" /></label>
          <label className="full">Industry<select name="industry"><option value="">Select industry</option><option>Banking &amp; Payments</option><option>Insurance</option><option>Healthcare</option><option>Manufacturing</option><option>Other</option></select></label>
          <div className="full"><span style={{fontSize:14,fontWeight:500}}>What are you interested in?</span>
            <div className="checks">
              <label><input type="checkbox" name="i" /> Nuroen Agent OS</label>
              <label><input type="checkbox" name="i" /> An industry solution</label>
              <label><input type="checkbox" name="i" /> Consulting</label>
              <label><input type="checkbox" name="i" /> Icarus Voice</label>
              <label><input type="checkbox" name="i" /> Private deployment</label>
              <label><input type="checkbox" name="i" /> Partnership</label>
            </div>
          </div>
          <label className="full">Which workflow would you like to see?<textarea name="workflow" rows={4} placeholder="For example: underwriting review for small business loans"></textarea></label>
          <div className="full"><button className="btn solid" type="submit" style={{width:'100%'}}>Book a workflow demo</button><p className="msg" role="status"></p></div>
        </form>
      </div></section>

      <section className="band" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What is Nuroen?</summary><p>Nuroen is an enterprise AI company. We build a platform for AI agents that follow your rules, design solutions for whole business lifecycles in banking, insurance, healthcare and manufacturing, and build them with you or for you.</p></details>
        <details><summary>Can an agent act without anyone approving it?</summary><p>Only as far as you allow. Each agent has a freedom level from L0 (a person runs every step) to L3 (unattended within caps), and you add approval steps for important actions.</p></details>
        <details><summary>Does our data leave our environment?</summary><p>That depends on how you deploy. If Nuroen runs in your cloud account or on your own servers, your data stays with you. The hosted service runs in Mumbai today, with other regions on request.</p></details>
        <details><summary>Do we have to replace our existing tools?</summary><p>No. Nuroen works alongside the systems you already use and adds a governed layer for agents that act across them.</p></details>
        <details><summary>How do we try it?</summary><p>Book a workflow demo, or start free from the Pricing page.</p></details>
      </div></section>
    </>
  )
}
