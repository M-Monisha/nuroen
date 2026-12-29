import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Blog, docs and guides | Nuroen',
  description: "Buyer's guides, industry explainers and governance how-tos for teams putting AI agents to work.",
}

export default function Insights() {
  return (
    <>
      <section className="phero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / Resources / Blog</div>
        <h1>Plain answers for teams putting AI agents to work.</h1>
        <p className="lead">Articles by Nuroen's product, security and industry specialists. Each one is written for decision-makers, in plain language, and names its author.</p>
        <div className="chips" role="group" aria-label="Filter articles by topic">
          <button type="button" className="chip on" data-f="All">All</button>
          <button type="button" className="chip" data-f="Buyer's guide">Buyer's guide</button>
          <button type="button" className="chip" data-f="Sovereign AI">Sovereign AI</button>
          <button type="button" className="chip" data-f="Governance">Governance</button>
          <button type="button" className="chip" data-f="Architecture">Architecture</button>
          <button type="button" className="chip" data-f="Banking & payments">Banking &amp; payments</button>
          <button type="button" className="chip" data-f="Insurance">Insurance</button>
          <button type="button" className="chip" data-f="Healthcare">Healthcare</button>
          <button type="button" className="chip" data-f="Manufacturing">Manufacturing</button>
          <button type="button" className="chip" data-f="Operations">Operations</button>
          <button type="button" className="chip" data-f="Voice">Voice</button>
          <button type="button" className="chip" data-f="Getting started">Getting started</button>
        </div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="posts" id="posts">
          <Link className="post feat" href="/article-sovereign-ai-agent-platform" data-cat="Sovereign AI" data-reveal>
            <figure><Image src="/img/blog_racks.jpg" alt="" width={1200} height={687} /></figure>
            <div className="pb"><div className="pmeta"><span>Sovereign AI</span><span className="pill">Sample article</span></div><h3>What is a sovereign AI agent platform? A plain-English guide</h3><p>What the words mean, why regulated companies care, and the questions to ask any vendor.</p><div className="byl"><span className="av"></span><span><b>Author to be confirmed</b><small>Suggested: Head of Product</small></span></div></div>
          </Link>
          {[
            {cat:"Buyer's guide",img:"/img/ind_itops.jpg",title:"How to choose an enterprise AI agent platform",desc:"The questions that separate a demo from a platform you can run in a regulated business."},
            {cat:"Governance",img:"/img/blog_columns.jpg",title:"AI agent governance: approvals, limits and proof",desc:"The controls that let a risk team say yes to AI agents."},
            {cat:"Governance",img:"/img/ind_manufacturing.jpg",title:"Human-in-the-loop AI: where people should stay in charge",desc:"Which decisions should always wait for a person, and how to design for it."},
          ].map((p,i) => (
            <article key={i} className="post" data-cat={p.cat} data-reveal>
              <figure><Image src={p.img} alt="" width={1200} height={687} /></figure>
              <div className="pb"><div className="pmeta"><span>{p.cat}</span><span className="pill soon">Planned</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="byl"><span className="av"></span><span><b>Author to be confirmed</b></span></div></div>
            </article>
          ))}
          {[
            {cat:"Banking & payments",img:"/img/ind_bank.jpg",title:"Agentic AI in lending: from application to collections",desc:"How specialised agents work on one loan file, with credit decisions left to people."},
            {cat:"Insurance",img:"/img/ind_insurance.jpg",title:"Agentic AI in insurance claims",desc:"A step-by-step look at a claim, and the points where a person should always decide."},
            {cat:"Healthcare",img:"/img/ind_healthcare.jpg",title:"Agentic AI in the healthcare revenue cycle",desc:"Authorization, coding, billing and denials: what agents can safely take on."},
          ].map((p,i) => (
            <article key={i} className="post" data-cat={p.cat} data-reveal>
              <figure><Image src={p.img} alt="" loading="lazy" width={1200} height={687} /></figure>
              <div className="pb"><div className="pmeta"><span>{p.cat}</span><span className="pill soon">Planned</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="byl"><span className="av"></span><span><b>Author to be confirmed</b></span></div></div>
            </article>
          ))}
        </div>
        <p className="empty" id="empty" hidden>No articles in this topic yet.</p>
      </div></section>

      <section className="band mist" id="newsletter"><div className="wrap demo">
        <div data-reveal>
          <div className="lbl">Newsletter</div>
          <h2 style={{marginTop:14}}>The Agentic Shift</h2>
          <p className="lead" style={{marginTop:18}}>Nuroen's newsletter on what is changing in enterprise AI, and what it means for regulated businesses.</p>
        </div>
        <form data-form noValidate data-reveal>
          <label className="full">Work email<input name="email" type="email" autoComplete="email" required /></label>
          <div className="full"><button className="btn solid" type="submit" style={{width:'100%'}}>Subscribe</button><p className="msg" role="status"></p></div>
        </form>
      </div></section>

      <CtaBand />
    </>
  )
}
