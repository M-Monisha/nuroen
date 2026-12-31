import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import { EdBand, EdEyebrow } from '@/components/EditorialSections'

export const metadata: Metadata = {
  title: 'What is a sovereign AI agent platform? A plain-English guide | Nuroen',
  description: 'What the words mean, why regulated companies care, and the questions to ask any vendor.',
}

export default function ArticleSovereignAI() {
  return (
    <>
      <section className="phero narrow">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / <Link href="/insights">Blog</Link> / Sovereign AI
          </div>
          <div className="ahero">
            <HeroSignature
              title="What is a sovereign AI agent platform? A plain-English guide"
              backHref="/insights"
              backLabel="Back to Insights"
            />
            <div className="abyl" style={{ marginTop: 22 }}>
              <span className="av lg"></span>
              <span>
                <b>Author to be confirmed</b>
                <small>Suggested: Head of Product · Nuroen</small>
              </span>
              <div className="ameta">
                <span>Sovereign AI</span>
                <span className="pill">Sample article</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EdBand tone="cream">
        <div className="abody" style={{ maxWidth: 820, margin: '0 auto', paddingTop: 0 }}>
          <div className="toc">
            <a href="#what-it-means">What &quot;sovereign AI&quot; actually means</a>
            <a href="#why-it-matters">Why regulated companies care</a>
            <a href="#questions">Questions to ask any vendor</a>
            <a href="#nuroen">How Nuroen approaches it</a>
          </div>

          <h2 id="what-it-means">What &quot;sovereign AI&quot; actually means</h2>
          <p>
            Sovereign AI means an organisation, or a country, keeps control over its AI: where the system runs, where data is stored, which models it uses and who can audit what it does.
          </p>
          <p>
            The term has become much more searched in 2026 as governments and regulated companies look to keep sensitive data and decisions within their own borders and systems. For an enterprise, the practical question is simpler: can you run AI inside your own environment, with your own rules, and prove what it did?
          </p>

          <h2 id="why-it-matters">Why regulated companies care</h2>
          <p>
            Banks, insurers and hospitals operate under rules about where data can be stored and processed, who can access it, and what records must be kept. A platform that processes your data in an unknown location, using models you did not choose, with no record of what happened, fails those rules.
          </p>
          <div className="ed-note-callout">
            This is a sample article. Final content will be written and approved by a named Nuroen author before launch.
          </div>

          <h2 id="questions">Questions to ask any vendor</h2>
          <ul className="alist">
            <li>Where exactly does the platform run, and where does data go?</li>
            <li>Can we bring our own AI models and providers?</li>
            <li>Can we deploy in our own cloud account or on our own servers?</li>
            <li>What is the record of every agent action, and can we download it?</li>
            <li>Who holds the encryption keys?</li>
          </ul>

          <h2 id="nuroen">How Nuroen approaches it</h2>
          <p>
            Nuroen can run hosted in Mumbai, as a private copy, inside your own Amazon, Microsoft or Google cloud account, or on your own servers, even fully offline. Enterprise customers can bring their own AI models and providers. Every agent step is recorded and downloadable. Keys stay in your own vault.
          </p>
          <p>
            See <Link href="/sovereign-ai">Deploy &amp; Sovereignty</Link> and <Link href="/trust">Trust &amp; Security</Link> for the current facts about what is in place today versus what is in progress.
          </p>
          <div style={{ marginTop: 28 }}>
            <EdEyebrow label="End of sample article" icon="file" />
          </div>
        </div>
      </EdBand>

      <CtaBand />
    </>
  )
}
