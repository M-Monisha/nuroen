import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import {
  EdBand,
  EdCardBoard,
  EdEyebrow,
  EdMatrixSplit,
  EdStatementSplit,
} from '@/components/EditorialSections'

export const metadata: Metadata = {
  title: 'Sovereign AI: deploy Nuroen on your terms',
  description:
    'Run AI agents hosted by us, in a private copy, in your own cloud or on your own servers, with your data and keys under your control.',
}

export default function SovereignAI() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Platform / Deploy &amp; Sovereignty
          </div>
          <HeroSignature title="Sovereign AI" backHref="/platform" backLabel="Back to Platform" />
          <div className="hs-body">
            <p className="cp-intro">
              Sovereign AI means you decide where your AI runs, where your data stays and who controls the keys. Nuroen runs where you need it, from our hosted service to your own servers with no internet connection.
            </p>
            <div className="cp-ctas">
              <Link className="btn solid" href="/contact">
                Book a workflow demo
              </Link>
              <Link className="btn ghost" href="/trust">
                Trust &amp; Security
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EdCardBoard
        tone="cream"
        eyebrow="Deployment"
        heading="Four ways to run Nuroen"
        subtitle="Your data, AI models and passwords stay under your control."
        cols={4}
        icon="server"
        items={[
          {
            eyebrow: 'Option 01',
            title: 'Hosted by us',
            body: 'The fastest way to start. Amazon Web Services in Mumbai, with backup data centres in the same region.',
            icon: 'layers',
          },
          {
            eyebrow: 'Option 02',
            title: 'Your own private copy',
            body: 'Hosted by us, used only by your company. Other regions on request.',
            icon: 'shield',
          },
          {
            eyebrow: 'Option 03',
            title: 'In your cloud account',
            body: "Inside your company's own Amazon, Microsoft or Google cloud.",
            icon: 'server',
          },
          {
            eyebrow: 'Option 04',
            title: 'On your own servers',
            body: 'In your data centre, even fully offline, on the Enterprise plan.',
            icon: 'lock',
          },
        ]}
        footerNote="Data and keys: choose which country your data stays in, limit where it can be sent, bring your own AI models and providers (Enterprise), and keep passwords and keys in your own vault."
      />

      <EdMatrixSplit
        tone="dark"
        eyebrow="Why it matters"
        heading="Three questions every regulator and board will ask"
        icon="scale"
        items={[
          {
            title: 'Where does our data go?',
            body: 'Only where you allow. With deployment in your cloud or on your servers, it never leaves your environment.',
            icon: 'database',
          },
          {
            title: 'Who controls the AI?',
            body: 'You do: which models, which agents, how much freedom, and who approves.',
            icon: 'shield',
          },
          {
            title: 'Can we prove what happened?',
            body: 'Yes. Every agent step is recorded, with who approved it, and can be downloaded.',
            icon: 'file',
          },
        ]}
      />

      <EdStatementSplit
        tone="stone"
        eyebrow="What is sovereign AI?"
        heading="Sovereign AI, in plain words"
        icon="compass"
        paragraphs={[
          'Sovereign AI means an organisation, or a country, keeps control over its AI: where it runs, where its data is stored, which models it uses and who can see what it does. The term has become much more searched in 2026 as governments and regulated companies look to keep sensitive data and decisions within their own borders and systems.',
          'For an enterprise, sovereignty is practical: can you run AI agents inside your own cloud or data centre, choose your own models, keep keys in your own vault, and prove what happened? With Nuroen, the answer to each is yes.',
        ]}
      />

      <EdBand tone="cream" id="faq">
        <div className="faq">
          <div style={{ marginBottom: 24 }}>
            <EdEyebrow label="FAQ" icon="compass" />
            <h2 className="ed-h2">Frequently asked questions</h2>
          </div>
          <details>
            <summary>What is sovereign AI?</summary>
            <p>
              AI that an organisation controls end to end: where it runs, where data stays, which models are used and who can audit it.
            </p>
          </details>
          <details>
            <summary>Can Nuroen run fully offline?</summary>
            <p>Yes, on your own servers on the Enterprise plan.</p>
          </details>
          <details>
            <summary>Can we use our own AI models?</summary>
            <p>Yes. Enterprise customers can bring their own models and providers.</p>
          </details>
          <details>
            <summary>Where is the hosted service located?</summary>
            <p>Amazon Web Services in Mumbai, India, with backups in the same region. Other regions are available on request.</p>
          </details>
        </div>
      </EdBand>

      <CtaBand />
    </>
  )
}
