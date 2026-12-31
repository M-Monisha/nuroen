import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'Ops Workbench: AI for IT operations teams | Nuroen',
  description: 'Early access: one workspace to see and manage what runs across servers, clusters, cloud and network devices.',
}

export default function OpsWorkbench() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Platform / Ops Workbench</div>
        <div className="lbl" style={{marginBottom:8}}>Ops Workbench</div>
        <HeroSignature title="Ops Workbench" backHref="/platform" backLabel="Back to Platform" />
        <p className="hero-tagline">AI for IT operations, with every change under control</p>
        <p className="lead">A workspace for operations teams to see what is running across servers, clusters, cloud accounts and network devices, and to act on it from one place, under the same rules and record as every Nuroen agent.</p>
        <div style={{marginTop:18}}><span className="badge soft">Early Access</span></div>
        <div className="ctas" style={{marginTop:30}}><Link className="btn solid" href="/contact">Request early access</Link></div>
      </div></section>

      <section className="band ops"><div className="wrap">
        <div data-reveal><div className="lbl">One workspace</div><h2 style={{marginTop:14}}>Every system your operations team touches, in one view</h2><p className="lead" style={{marginTop:18}}>Work across Linux servers, Kubernetes, cloud and network devices, with runbooks at hand and context kept between sessions.</p></div>
        <div data-reveal>
          <Image className="shot" src="/img/app/dark-07.webp" alt="Operations view listing agent work, sample data" width={2880} height={1800} sizes="(max-width:900px) 90vw, 55vw" />
        </div>
      </div></section>

      <section className="band mist"><div className="wrap"><div className="ph">Early Access: Nuroen to confirm the features available today, who Ops Workbench is for, and what early access includes.</div></div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">AI for IT operations</div><h2 style={{marginTop:14}}>AI for IT operations, with a person in control of every change</h2></div><div className="prose"><p>IT operations teams work across servers, Kubernetes clusters, cloud accounts and network devices, often under pressure during an incident. AI for IT operations (often called AIOps) helps by reading alerts, gathering context and suggesting next steps.</p><p>Ops Workbench brings that into one workspace, under the same rules and record as every Nuroen agent: an agent can investigate, but restarts and changes wait for approval, and every command is recorded.</p></div></div>
      </div></section>

      <section className="band mist" id="faq"><div className="wrap faq">
        <div className="head" style={{marginBottom:30}}><div className="lbl">FAQ</div><h2 style={{marginTop:14}}>Frequently asked questions</h2></div>
        <details><summary>What is AIOps?</summary><p>Short for AI for IT operations: using AI to help IT teams detect, investigate and resolve incidents faster across their infrastructure.</p></details>
        <details><summary>Is Ops Workbench available today?</summary><p>It is in Early Access. Tell us about your environment and we'll show you what is available.</p></details>
        <details><summary>Can an agent restart a production service on its own?</summary><p>Only if you allow it. By default, changes and restarts wait for a person, and every step is recorded.</p></details>
      </div></section>

      <CtaBand heading="Join the Ops Workbench early access." body="Tell us about your operations environment and we'll show you what is available today." />
    </>
  )
}
