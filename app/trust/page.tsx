import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import { EdBand, EdEyebrow } from '@/components/EditorialSections'

export const metadata: Metadata = {
  title: 'Trust and security | Nuroen',
  description: 'Hosting, certification status, data handling and how to reach the Nuroen security team.',
}

const QA_ROWS = [
  {
    q: 'Where is data hosted?',
    status: 'TODAY',
    a: 'Amazon Web Services in Mumbai, India, with backup data centres in the same region.',
  },
  {
    q: 'Can we host elsewhere?',
    status: 'AVAILABLE',
    a: 'Multi-region on request, a dedicated environment, your own cloud, or your own servers on the Enterprise plan.',
  },
  {
    q: 'SOC 2 (independent security audit)',
    status: 'IN PROGRESS',
    a: 'Readiness work began in November 2026. No audit has started yet.',
  },
  {
    q: 'ISO 27001 (international security standard)',
    status: 'NOT YET',
    a: 'Not certified.',
  },
  {
    q: 'HIPAA (US health-data law)',
    status: 'NOT YET',
    a: 'Not certified. No Business Associate Agreement has been signed yet.',
  },
  {
    q: 'Data processing agreement (EU privacy law, GDPR)',
    status: 'IN PROGRESS',
    a: 'A Data Processing Agreement is in draft for counsel review.',
  },
  {
    q: 'Card payments',
    status: 'VIA PARTNER',
    a: 'Card payments are handled by Razorpay, which holds PCI DSS. Nuroen never stores card data.',
  },
  {
    q: 'Audit logs',
    status: 'AVAILABLE',
    a: "Download your company's activity record from the portal.",
  },
  {
    q: 'Uptime',
    status: 'CONTRACTUAL',
    a: 'Set in your contract. No public uptime percentage is published.',
  },
  {
    q: 'Contracts',
    status: 'LEGAL',
    a: 'terms',
  },
  {
    q: 'Reporting a vulnerability',
    status: 'SECURITY',
    a: 'vuln',
  },
]

export default function Trust() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Platform / Trust &amp; Security
          </div>
          <HeroSignature eyebrow="Company" title="Trust & Security" backHref="/platform" backLabel="Back to Platform" />
          <div className="hs-body">
            <p className="cp-intro">
              Security reviews go faster with facts. Here is what is in place today, what is in progress, and how to reach our security team.
            </p>
            <div className="cp-ctas">
              <a className="btn solid" href="#pack">
                Request the security pack
              </a>
              <a className="btn ghost" href="mailto:security@nuroen.ai">
                security@nuroen.ai
              </a>
            </div>
          </div>
        </div>
      </section>

      <EdBand tone="cream">
        <div className="ed-head-row">
          <div className="ed-head-left">
            <EdEyebrow label="Security questions answered" icon="shield" />
            <h2 className="ed-h2">The first questions your security team will ask</h2>
          </div>
          <p className="ed-head-sub">Answers as published by Nuroen, December 2026.</p>
        </div>

        <div className="ed-qa-list">
          {QA_ROWS.map(row => (
            <div className="ed-qa-row" key={row.q}>
              <div className="ed-qa-q">{row.q}</div>
              <span className="ed-qa-status">{row.status}</span>
              <div className="ed-qa-a">
                {row.a === 'terms' ? (
                  <>
                    Governed by the <Link href="/terms">Terms of Use</Link>, under Indian law.
                  </>
                ) : row.a === 'vuln' ? (
                  <>
                    Email <a href="mailto:security@nuroen.ai">security@nuroen.ai</a>. Reports are acknowledged within 3 business days; confirmed critical issues are fixed within 7 days, high within 30 and medium within 90.
                  </>
                ) : (
                  row.a
                )}
              </div>
            </div>
          ))}
        </div>
      </EdBand>

      <EdBand tone="dark" id="pack">
        <div className="demo">
          <div>
            <EdEyebrow label="Security pack" icon="lock" />
            <h2 className="ed-h2">Get the security pack for your review</h2>
            <p className="ed-sub" style={{ marginTop: 16 }}>
              Architecture, data handling and deployment details for your security and procurement teams.
            </p>
          </div>
          <form className="ed-form-card" data-form noValidate>
            <label>
              Full name
              <input name="name" data-name="your name" autoComplete="name" required />
            </label>
            <label>
              Work email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label className="full">
              Company
              <input name="company" data-name="your company" autoComplete="organization" required />
            </label>
            <div className="full">
              <button className="btn solid" type="submit" style={{ width: '100%' }}>
                Request the security pack
              </button>
              <p className="msg" role="status"></p>
            </div>
          </form>
        </div>
      </EdBand>

      <EdBand tone="stone" id="faq">
        <div className="faq">
          <div style={{ marginBottom: 24 }}>
            <EdEyebrow label="FAQ" icon="compass" />
            <h2 className="ed-h2">Frequently asked questions</h2>
          </div>
          <details>
            <summary>How secure are AI agents on Nuroen?</summary>
            <p>
              Agents use your company login and role-based access, keep secrets in your own vault, follow your rules at run time and record every step. You can stop any agent instantly.
            </p>
          </details>
          <details>
            <summary>Is Nuroen SOC 2 certified?</summary>
            <p>Not yet. Readiness work began in November 2026; no audit has started.</p>
          </details>
          <details>
            <summary>Can we run a security review?</summary>
            <p>Yes. Request the security pack on this page or email security@nuroen.ai.</p>
          </details>
        </div>
      </EdBand>

      <CtaBand />
    </>
  )
}
