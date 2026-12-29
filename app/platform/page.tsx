import type { Metadata } from 'next'
import DashGallery from '@/components/DashGallery'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Enterprise AI agent platform: Nuroen Platform',
  description: 'One foundation to build, orchestrate, govern and deploy enterprise AI agents: Nuroen Agent OS, Ops Workbench, ICARUS and Icarus Voice.',
}

export default function Platform() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Platform</div>
        <h1>The enterprise AI agent platform, built for control.</h1>
        <p className="lead">Nuroen is one technology foundation: products to build and run AI agents, and shared capabilities that keep every agent inside your rules. It works alongside the software you already use; it doesn't replace it.</p>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Book a workflow demo</Link><Link className="btn ghost" href="/governance">How governance works</Link></div>
        <div className="toc2"><a href="#products">Products</a><a href="#builder">Builder &amp; Studio</a><a href="#orchestration">Orchestration</a><Link href="/governance">Runtime Governance</Link><a href="#integrations">Integrations</a><Link href="/sovereign-ai">Deploy &amp; Sovereignty</Link><Link href="/trust">Trust &amp; Security</Link></div>
      </div></section>
      <DashGallery />

      <section className="band" id="products"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Products</div><h2 style={{marginTop:14}}>Four products, one foundation.</h2></div>
        <div className="cards2">
          <Link href="/agent-os" data-reveal><div className="lbl">Nuroen Agent OS <span className="status available">Available</span></div><h3>Build, orchestrate, govern and deploy enterprise AI agents.</h3><p>The core platform: describe an outcome in plain words, or start from 113 prebuilt agents.</p><span className="more">Explore →</span></Link>
          <Link href="/ops-workbench" data-reveal><div className="lbl">Ops Workbench <span className="status">Early Access</span></div><h3>Operational intelligence, visibility and management.</h3><p>One place for operations teams to see and act on what is running.</p><span className="more">Explore →</span></Link>
          <Link href="/icarus" data-reveal><div className="lbl">ICARUS</div><h3>The intelligence and model layer.</h3><p>Turns plain-English instructions into step-by-step workflows and picks the right AI model for each task.</p><span className="more">Explore →</span></Link>
          <Link href="/icarus-voice" data-reveal><div className="lbl">Icarus Voice <span className="status">New</span></div><h3>Voice agents: talk, phone and live assist.</h3><p>Governed voice agents for customer and employee conversations.</p><span className="more">Explore →</span></Link>
        </div>
      </div></section>

      <section className="band mist build-scroll" data-scroll-section><div className="wrap">
        <div className="head" data-reveal><div className="lbl">How it works</div><h2 style={{marginTop:14}}>Build agents within the boundaries of your business.</h2></div>
        <div className="steps" data-reveal data-scroll-steps>
          <div className="rail"><i></i></div>
          <article><h3>1. Build</h3><p>Describe the work in plain language, or start from a prebuilt agent.</p><ul><li>113 prebuilt agents across HR, IT, Finance, Manufacturing and Marketing</li><li>Web platform and IDE</li></ul></article>
          <article><h3>2. Govern</h3><p>Decide what each agent may do, and when a person must approve.</p><ul><li>Rules, and steps that need a person's approval</li><li>A spending limit for each agent</li></ul></article>
          <article><h3>3. Run</h3><p>Agents work across your connected systems, with only as much freedom as you give them.</p><ul><li>Freedom levels from L0 (manual) to L3 (full, capped)</li><li>A stop button for any agent, any time</li></ul></article>
          <article><h3>4. Prove</h3><p>Every step is written down, so auditors can see what happened and who approved it.</p><ul><li>A record built so past steps can't be quietly changed</li><li>Download it into your security team's tools</li></ul></article>
        </div>
      </div></section>

      <section className="band" id="builder"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Builder &amp; Studio</div><h2 style={{marginTop:14}}>From a sentence to a working agent.</h2></div><p className="lead">Describe an outcome in plain words. Nuroen builds, tests and runs the agent, and you approve what matters. Developers can work in the IDE; everyone else uses the web platform.</p></div>
        <div className="grid4">
          <article data-reveal><h3>Describe it</h3><p>Ask or build: type the outcome, choose agent or workflow, and name who approves.</p></article>
          <article data-reveal><h3>Start from the catalog</h3><p>113 prebuilt agents across HR, IT, Finance, Manufacturing and Marketing, installed in one click.</p></article>
          <article data-reveal><h3>Test before it runs</h3><p>A playground and an evaluation center to check quality before anything goes live.</p></article>
          <article data-reveal><h3>Knowledge you approve</h3><p>Agents answer only from documents and sources you add.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="orchestration"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Orchestration</div><h2 style={{marginTop:14}}>Many agents, one shared business record.</h2></div><p className="lead">Real business processes need several specialised agents. Nuroen lets them work on one shared state and hand work to each other, with approvals between the steps that matter.</p></div>
        <div className="cards3">
          <article data-reveal><h3>Shared state</h3><p>Every agent in a process reads and writes the same record, so nothing is lost between hand-offs.</p></article>
          <article data-reveal><h3>Hand-offs with approval</h3><p>When work moves from one agent to the next, a person can be required to approve it first.</p></article>
          <article data-reveal><h3>Master workflows</h3><p>Define an end-to-end, multi-step workflow, or orchestrate multiple agents to work together.</p></article>
        </div>
      </div></section>

      <section className="band" id="integrations"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Integrations</div><h2 style={{marginTop:14}}>Works with the systems you already run.</h2></div><p className="lead">Ready-made connectors link agents to your business software. Your staff sign in with the company login they already use.</p></div>
        <div className="idline" data-reveal><b>Logins and access:</b> company sign-in with Azure AD, Okta, Google or Ping. Accounts are added and removed automatically, each person sees only what their role allows, and emergency access needs a second check. Passwords and keys stay in your own vault (HashiCorp, AWS or Azure).</div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What is an enterprise AI agent platform?</summary><p>Software for building, running and controlling AI agents across a company's systems. An enterprise platform adds what businesses need: company login, permissions, approvals, spending limits, a full record of every step and a choice of where it runs.</p></details>
        <details><summary>How is Nuroen different from a chatbot builder?</summary><p>Chatbots answer questions. Nuroen agents carry out work across your systems, so the platform is built around control: freedom levels, approvals, rules checked at run time and a step-by-step record.</p></details>
        <details><summary>Do we need developers to use it?</summary><p>No. Business teams can describe an agent in plain words or start from 113 prebuilt agents. Developers can work in the IDE.</p></details>
        <details><summary>Where does Nuroen run?</summary><p>Hosted by Nuroen in Mumbai, as a private copy, in your own cloud account, or on your own servers, even offline, on the Enterprise plan.</p></details>
      </div></section>

      <CtaBand />
    </>
  )
}
