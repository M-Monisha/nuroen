import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import { EdBand, EdEyebrow } from '@/components/EditorialSections'

export const metadata: Metadata = {
  title: 'Blog, docs and guides | Nuroen',
  description: "Buyer's guides, industry explainers and governance how-tos for teams putting AI agents to work.",
}

const TOPICS = [
  'All',
  "Buyer's guide",
  'Sovereign AI',
  'Governance',
  'Architecture',
  'Banking & payments',
  'Insurance',
  'Healthcare',
  'Manufacturing',
  'Operations',
  'Voice',
  'Getting started',
]

const PLANNED_ARTICLES = [
  {
    cat: "Buyer's guide",
    img: '/img/ind_itops.jpg',
    title: 'How to choose an enterprise AI agent platform',
    desc: 'The questions that separate a demo from a platform you can run in a regulated business.',
  },
  {
    cat: 'Governance',
    img: '/img/blog_columns.jpg',
    title: 'AI agent governance: approvals, limits and proof',
    desc: 'The controls that let a risk team say yes to AI agents.',
  },
  {
    cat: 'Governance',
    img: '/img/ind_manufacturing.jpg',
    title: 'Human-in-the-loop AI: where people should stay in charge',
    desc: 'Which decisions should always wait for a person, and how to design for it.',
  },
  {
    cat: 'Banking & payments',
    img: '/img/ind_bank.jpg',
    title: 'Agentic AI in lending: from application to collections',
    desc: 'How specialised agents work on one loan file, with credit decisions left to people.',
  },
  {
    cat: 'Insurance',
    img: '/img/ind_insurance.jpg',
    title: 'Agentic AI in insurance claims',
    desc: 'A step-by-step look at a claim, and the points where a person should always decide.',
  },
  {
    cat: 'Healthcare',
    img: '/img/ind_healthcare.jpg',
    title: 'Agentic AI in the healthcare revenue cycle',
    desc: 'Authorization, coding, billing and denials: what agents can safely take on.',
  },
]

export default function Insights() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Resources / Blog
          </div>
          <HeroSignature title="Insights" backHref="/" backLabel="Back to Home" />
          <div className="hs-body">
            <p className="cp-intro">
              Articles by Nuroen&apos;s product, security and industry specialists. Each one is written for decision-makers, in plain language, and names its author.
            </p>
            <div className="chips" role="group" aria-label="Filter articles by topic">
              {TOPICS.map((topic, idx) => (
                <button
                  key={topic}
                  type="button"
                  className={`chip${idx === 0 ? ' on' : ''}`}
                  data-f={topic}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EdBand tone="cream">
        <div className="posts" id="posts">
          <Link className="post feat" href="/article-sovereign-ai-agent-platform" data-cat="Sovereign AI">
            <figure>
              <Image src="/img/blog_racks.jpg" alt="" width={1200} height={687} />
            </figure>
            <div className="pb">
              <div className="pmeta">
                <span>Sovereign AI</span>
                <span className="pill">Sample article</span>
              </div>
              <h3>What is a sovereign AI agent platform? A plain-English guide</h3>
              <p>What the words mean, why regulated companies care, and the questions to ask any vendor.</p>
              <div className="byl">
                <span className="av"></span>
                <span>
                  <b>Author to be confirmed</b>
                  <small>Suggested: Head of Product</small>
                </span>
              </div>
            </div>
          </Link>

          {PLANNED_ARTICLES.map((p, i) => (
            <article key={i} className="post" data-cat={p.cat}>
              <figure>
                <Image
                  src={p.img}
                  alt=""
                  loading={i >= 3 ? 'lazy' : undefined}
                  width={1200}
                  height={687}
                />
              </figure>
              <div className="pb">
                <div className="pmeta">
                  <span>{p.cat}</span>
                  <span className="pill soon">Planned</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="byl">
                  <span className="av"></span>
                  <span>
                    <b>Author to be confirmed</b>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="empty" id="empty" hidden>
          No articles in this topic yet.
        </p>
      </EdBand>

      <EdBand tone="dark" id="newsletter">
        <div className="demo">
          <div>
            <EdEyebrow label="Newsletter" icon="sparkles" />
            <h2 className="ed-h2">The Agentic Shift</h2>
            <p className="ed-sub" style={{ marginTop: 16 }}>
              Nuroen&apos;s newsletter on what is changing in enterprise AI, and what it means for regulated businesses.
            </p>
          </div>
          <form className="ed-form-card" data-form noValidate>
            <label className="full">
              Work email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <div className="full">
              <button className="btn solid" type="submit" style={{ width: '100%' }}>
                Subscribe
              </button>
              <p className="msg" role="status"></p>
            </div>
          </form>
        </div>
      </EdBand>

      <CtaBand />
    </>
  )
}
