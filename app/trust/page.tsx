import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Trust and security | Nuroen',
  description: 'Hosting, certification status, data handling and how to reach the Nuroen security team.',
}

export default function Trust() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Platform / Trust &amp; Security</div>
        <h1>Clear about where we stand.</h1>
        <p className="lead">Security reviews go faster with facts. Here is what is in place today, what is in progress, and how to reach our security team.</p>
        <div className="ctas" style={{marginTop:30}}><a className="btn solid" href="#pack">Request the security pack</a><a className="btn ghost" href="mailto:security@nuroen.ai">security@nuroen.ai</a></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Security questions answered</div><h2 style={{marginTop:14}}>The first questions your security team will ask.</h2></div><p className="lead">Answers as published by Nuroen, December 2026.</p></div>
        <table className="qa" data-reveal>
          <thead><tr><th>Question</th><th>Answer</th></tr></thead>
          <tbody>
            <tr><td>Where is data hosted?</td><td><span className="st">TODAY</span>Amazon Web Services in Mumbai, India, with backup data centres in the same region.</td></tr>
            <tr><td>Can we host elsewhere?</td><td><span className="st">AVAILABLE</span>Multi-region on request, a dedicated environment, your own cloud, or your own servers on the Enterprise plan.</td></tr>
            <tr><td>SOC 2 (independent security audit)</td><td><span className="st in">IN PROGRESS</span>Readiness work began in November 2026. No audit has started yet.</td></tr>
            <tr><td>ISO 27001 (international security standard)</td><td><span className="st">NOT YET</span>Not certified.</td></tr>
            <tr><td>HIPAA (US health-data law)</td><td><span className="st">NOT YET</span>Not certified. No Business Associate Agreement has been signed yet.</td></tr>
            <tr><td>Data processing agreement (EU privacy law, GDPR)</td><td><span className="st in">IN PROGRESS</span>A Data Processing Agreement is in draft for counsel review.</td></tr>
            <tr><td>Card payments</td><td><span className="st">VIA PARTNER</span>Card payments are handled by Razorpay, which holds PCI DSS. Nuroen never stores card data.</td></tr>
            <tr><td>Audit logs</td><td><span className="st">AVAILABLE</span>Download your company's activity record from the portal.</td></tr>
            <tr><td>Uptime</td><td>Set in your contract. No public uptime percentage is published.</td></tr>
            <tr><td>Contracts</td><td>Governed by the <a href="https://www.nuroen.com/terms">Terms of Use</a>, under Indian law.</td></tr>
            <tr><td>Reporting a vulnerability</td><td>Email <a href="mailto:security@nuroen.ai">security@nuroen.ai</a>. Reports are acknowledged within 3 business days; confirmed critical issues are fixed within 7 days, high within 30 and medium within 90.</td></tr>
          </tbody>
        </table>
      </div></section>

      <section className="band mist" id="pack"><div className="wrap demo">
        <div data-reveal>
          <div className="lbl">Security pack</div>
          <h2 style={{marginTop:14}}>Get the security pack for your review.</h2>
          <p className="lead" style={{marginTop:18}}>Architecture, data handling and deployment details for your security and procurement teams.</p>
        </div>
        <form data-form noValidate data-reveal>
          <label>Full name<input name="name" data-name="your name" autoComplete="name" required /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="full">Company<input name="company" data-name="your company" autoComplete="organization" required /></label>
          <div className="full"><button className="btn solid" type="submit" style={{width:'100%'}}>Request the security pack</button><p className="msg" role="status"></p></div>
        </form>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>How secure are AI agents on Nuroen?</summary><p>Agents use your company login and role-based access, keep secrets in your own vault, follow your rules at run time and record every step. You can stop any agent instantly.</p></details>
        <details><summary>Is Nuroen SOC 2 certified?</summary><p>Not yet. Readiness work began in November 2026; no audit has started.</p></details>
        <details><summary>Can we run a security review?</summary><p>Yes. Request the security pack on this page or email security@nuroen.ai.</p></details>
      </div></section>

      <CtaBand />
    </>
  )
}
