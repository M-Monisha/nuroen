import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Sovereign AI: deploy Nuroen on your terms',
  description: 'Run AI agents hosted by us, in a private copy, in your own cloud or on your own servers, with your data and keys under your control.',
}

export default function SovereignAI() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Platform / Deploy &amp; Sovereignty</div>
        <div className="lbl" style={{marginBottom:8}}>Sovereign AI</div>
        <h1>Your intelligence, your systems, your rules.</h1>
        <p className="lead">Sovereign AI means you decide where your AI runs, where your data stays and who controls the keys. Nuroen runs where you need it, from our hosted service to your own servers with no internet connection.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/trust">Trust &amp; Security</Link></div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Deployment</div><h2 style={{marginTop:14}}>Four ways to run Nuroen.</h2></div><p className="lead">Your data, AI models and passwords stay under your control.</p></div>
        <div className="dep">
          <article data-reveal>
            <svg className="ring" viewBox="0 0 54 54" fill="none" stroke="#000" strokeWidth="1.5" aria-hidden="true"><circle cx="27" cy="27" r="25" strokeDasharray="3 4"/><circle cx="27" cy="27" r="4" fill="#000"/></svg>
            <h3>Hosted by us</h3><p>The fastest way to start. Amazon Web Services in Mumbai, with backup data centres in the same region.</p>
          </article>
          <article data-reveal>
            <svg className="ring" viewBox="0 0 54 54" fill="none" stroke="#000" strokeWidth="1.5" aria-hidden="true"><circle cx="27" cy="27" r="25"/><circle cx="27" cy="27" r="4" fill="#000"/></svg>
            <h3>Your own private copy</h3><p>Hosted by us, used only by your company. Other regions on request.</p>
          </article>
          <article data-reveal>
            <svg className="ring" viewBox="0 0 54 54" fill="none" stroke="#000" strokeWidth="1.5" aria-hidden="true"><circle cx="27" cy="27" r="25"/><circle cx="27" cy="27" r="15"/><circle cx="27" cy="27" r="4" fill="#000"/></svg>
            <h3>In your cloud account</h3><p>Inside your company's own Amazon, Microsoft or Google cloud.</p>
          </article>
          <article data-reveal>
            <svg className="ring" viewBox="0 0 54 54" fill="none" stroke="#000" strokeWidth="2.4" aria-hidden="true"><circle cx="27" cy="27" r="25"/><circle cx="27" cy="27" r="15"/><circle cx="27" cy="27" r="6" fill="#000"/></svg>
            <h3>On your own servers</h3><p>In your data centre, even fully offline, on the Enterprise plan.</p>
          </article>
        </div>
        <div className="idline" data-reveal><b>Data and keys:</b> choose which country your data stays in, limit where it can be sent, bring your own AI models and providers (Enterprise), and keep passwords and keys in your own vault.</div>
      </div></section>

      <section className="band mist"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Why it matters</div><h2 style={{marginTop:14}}>Three questions every regulator and board will ask.</h2></div>
        <div className="cards3">
          <article data-reveal><h3>Where does our data go?</h3><p>Only where you allow. With deployment in your cloud or on your servers, it never leaves your environment.</p></article>
          <article data-reveal><h3>Who controls the AI?</h3><p>You do: which models, which agents, how much freedom, and who approves.</p></article>
          <article data-reveal><h3>Can we prove what happened?</h3><p>Yes. Every agent step is recorded, with who approved it, and can be downloaded.</p></article>
        </div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">What is sovereign AI?</div><h2 style={{marginTop:14}}>Sovereign AI, in plain words.</h2></div><div className="prose"><p>Sovereign AI means an organisation, or a country, keeps control over its AI: where it runs, where its data is stored, which models it uses and who can see what it does. The term has become much more searched in 2026 as governments and regulated companies look to keep sensitive data and decisions within their own borders and systems.</p><p>For an enterprise, sovereignty is practical: can you run AI agents inside your own cloud or data centre, choose your own models, keep keys in your own vault, and prove what happened? With Nuroen, the answer to each is yes.</p></div></div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What is sovereign AI?</summary><p>AI that an organisation controls end to end: where it runs, where data stays, which models are used and who can audit it.</p></details>
        <details><summary>Can Nuroen run fully offline?</summary><p>Yes, on your own servers on the Enterprise plan.</p></details>
        <details><summary>Can we use our own AI models?</summary><p>Yes. Enterprise customers can bring their own models and providers.</p></details>
        <details><summary>Where is the hosted service located?</summary><p>Amazon Web Services in Mumbai, India, with backups in the same region. Other regions are available on request.</p></details>
      </div></section>

      <CtaBand />
    </>
  )
}
