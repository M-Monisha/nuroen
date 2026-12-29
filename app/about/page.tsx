import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'About Nuroen',
  description: 'Nuroen is an enterprise technology company for governed AI: platform, industry solutions and consulting.',
}

export default function About() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Resources / About Nuroen</div>
        <h1>An enterprise technology company for governed AI.</h1>
        <p className="lead">Nuroen builds the technology for enterprise AI agents, designs solutions for whole business lifecycles, and builds them alongside the companies that use them. Our promise: your intelligence, your systems, your rules.</p>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">What we believe</div><h2 style={{marginTop:14}}>We build the technology. We understand the business lifecycle.</h2></div><p className="lead">We help enterprises build their own solutions, and where specialised engineering is needed, we build alongside them.</p></div>
        <div className="grid4">
          <article data-reveal><h3>Sovereignty</h3><p>Private infrastructure and control of your data.</p></article>
          <article data-reveal><h3>Governance</h3><p>Policy checks and human approval for critical actions.</p></article>
          <article data-reveal><h3>Execution</h3><p>Agents that carry out real business workflows.</p></article>
          <article data-reveal><h3>Accountability</h3><p>Recorded actions and evidence for review.</p></article>
        </div>
      </div></section>

      <section className="band mist" id="vision"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Vision &amp; roadmap</div><h2 style={{marginTop:14}}>Where Nuroen is going.</h2></div>
        <div className="ph">Nuroen to supply the vision statement and public roadmap themes.</div>
      </div></section>

      <section className="band" id="leadership"><div className="wrap">
        <div className="sec-head" data-reveal><div><div className="lbl">Leadership</div><h2 style={{marginTop:14}}>Built by people who have run enterprise technology.</h2></div><p className="lead">Our leaders come from IBM, Kyndryl, Accenture, Wipro, BMC, ANZ and Micro Focus.</p></div>
        <div className="people">
          <article data-reveal><div className="avatar">KH</div><h3>Ketan Hirani</h3><p className="role">Founder &amp; CEO</p><p>Previously at IBM, Wipro, BMC, ANZ and Micro Focus.</p></article>
          <article data-reveal><div className="avatar">AP</div><h3>Anand Swaroop Patial</h3><p className="role">Co-founder</p><p>Previously at IBM, Kyndryl and Accenture.</p></article>
          <article data-reveal><div className="avatar">SS</div><h3>Sandip Sorathia</h3><p className="role">Co-founder</p><p>Background to be added.</p></article>
          <article data-reveal><div className="avatar">SS</div><h3>Salil Shivhare</h3><p className="role">Chief Business Officer</p><p>Leads sales and alliances.</p></article>
        </div>
        <div className="ph">Names, titles and backgrounds are from public LinkedIn profiles and need Nuroen's approval, plus photos, before launch.</div>
      </div></section>

      <section className="band mist" id="recognition"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Recognition</div><h2 style={{marginTop:14}}>Programmes and recognition.</h2></div>
        <div className="status" data-reveal><div>Member of NVIDIA Inception<span>2026</span></div></div>
        <div className="ph">Nuroen to supply other awards and recognition.</div>
      </div></section>

      <section className="band" id="partners"><div className="wrap">
        <div className="head" data-reveal><div className="lbl">Partners &amp; ecosystem</div><h2 style={{marginTop:14}}>Technology and consulting partners.</h2></div>
        <div className="ph">Nuroen to supply partner names and logos, with permission to show them.</div>
      </div></section>

      <section className="band mist" id="careers"><div className="wrap">
        <div className="idline" data-reveal><b>Company:</b> Nuroen AI is a product of Atlasiops Technologies Private Limited, Ahmedabad, India. Careers: open roles to be listed; meanwhile write to <a href="mailto:contact@nuroen.ai">contact@nuroen.ai</a>.</div>
      </div></section>

      <CtaBand />
    </>
  )
}
