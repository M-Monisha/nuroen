import Link from 'next/link'
import type { ReactNode } from 'react'
import LegalToc from '@/components/LegalToc'
import HeroSignature from '@/components/HeroSignature'

export interface LegalSection {
  id: string
  num: string
  title: string
  content: ReactNode
}

export interface LegalDoc {
  slug: '/privacy' | '/terms' | '/refund-policy'
  title: string
  subtitle: string
  effective: string
  updated: string
  intro: ReactNode
  callout?: {
    title: string
    body: ReactNode
  }
  sections: LegalSection[]
}

const legalLinks: { href: LegalDoc['slug']; label: string }[] = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
  { href: '/refund-policy', label: 'Refund & Cancellation Policy' },
]

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const others = legalLinks.filter(l => l.href !== doc.slug)
  const tocItems = doc.sections.map(({ id, num, title }) => ({ id, num, title }))

  return (
    <>
      <section className="phero lgl-hero">
        <div className="wrap">
          <HeroSignature title={doc.title} eyebrow="Legal" backHref="/" backLabel="Back to Home" />
          <p className="lead">{doc.subtitle}</p>
          <div className="lgl-meta">
            <span><strong>Effective:</strong> {doc.effective}</span>
            <span><strong>Last updated:</strong> {doc.updated}</span>
            <span><strong>Sections:</strong> {doc.sections.length}</span>
          </div>
        </div>
      </section>

      <section className="lgl-wrap-sec">
        <div className="wrap lgl-layout">
          <aside className="lgl-aside" aria-label="On this page">
            <div className="lgl-toc-card">
              <div className="lgl-toc-title">Contents</div>
              <nav>
                <LegalToc items={tocItems} />
              </nav>
            </div>

            <div className="lgl-other-card">
              <div className="lgl-toc-title">Other policies</div>
              {others.map(l => (
                <Link key={l.href} href={l.href} className="lgl-other-link">
                  {l.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </aside>

          <article className="lgl-article">
            <details className="lgl-mobile-toc">
              <summary>Contents ({doc.sections.length} sections)</summary>
              <LegalToc items={tocItems} />
            </details>

            <div className="lgl-intro">{doc.intro}</div>

            {doc.callout && (
              <div className="lgl-callout">
                <strong>{doc.callout.title}</strong>
                <div>{doc.callout.body}</div>
              </div>
            )}

            <div className="lgl-sections">
              {doc.sections.map(s => (
                <section key={s.id} id={s.id} className="lgl-section">
                  <h2>
                    <span className="lgl-sec-num">{s.num}</span>
                    <span>{s.title}</span>
                  </h2>
                  <div className="lgl-sec-body">{s.content}</div>
                </section>
              ))}
            </div>

            <footer className="lgl-footer-card">
              <div>
                <strong>Questions about this policy?</strong>
                <p>
                  Contact Atlasiops Technologies Private Limited at{' '}
                  <a href="mailto:privacy@nuroen.ai">privacy@nuroen.ai</a>.
                </p>
              </div>
              <div className="lgl-footer-links">
                {others.map(l => (
                  <Link key={l.href} href={l.href} className="btn ghost">
                    {l.label}
                  </Link>
                ))}
              </div>
            </footer>
          </article>
        </div>
      </section>
    </>
  )
}
