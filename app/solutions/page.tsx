import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import BulletText from '@/components/BulletText'
import MobileSnapStrip from '@/components/MobileSnapStrip'
import { CsBentoBox, CsEditorialLedger } from '@/components/CsLayouts'

export const metadata: Metadata = {
  title: 'Agentic AI solutions by industry | Nuroen',
  description:
    'Domain-aligned and cross-industry architectures for business lifecycles — banking and payments, insurance, healthcare, manufacturing and six horizontal enterprise capabilities.',
}

const industries = [
  {
    href: '/solutions/banking-and-payments',
    img: '/img/ind_bank.jpg',
    alt: 'Classical bank building',
    tag: 'Banking & Payments',
    title: 'Governed intelligence across banking and payments lifecycles.',
    modules: 'Lending & credit · Cards & payments',
    desc: 'Coordinate intake, evidence gathering, policy checks, human decisions and controlled operational actions without replacing core banking systems.',
  },
  {
    href: '/solutions/insurance',
    img: '/img/ind_insurance.jpg',
    alt: 'Two people reviewing claim documents',
    tag: 'Insurance',
    title: 'Connected intelligence for underwriting and claims operations.',
    modules: 'Underwriting · Claims',
    desc: 'Organize submissions, retrieve underwriting and coverage evidence, route exceptions and keep final decisions with authorized personnel.',
  },
  {
    href: '/solutions/healthcare',
    img: '/img/ind_healthcare.jpg',
    alt: 'Hospital corridor',
    tag: 'Healthcare',
    title: 'Connected intelligence for healthcare administration and revenue workflows.',
    modules: 'Clinic operations · Claims, TPA & revenue',
    desc: 'Reduce fragmented administrative work across intake, authorization, billing and denial follow-up while keeping clinical decisions under qualified authority.',
  },
  {
    href: '/solutions/manufacturing',
    img: '/img/ind_manufacturing.jpg',
    alt: 'Industrial robot arm',
    tag: 'Manufacturing',
    title: 'Connected intelligence from material replenishment to lot traceability.',
    modules: 'C-parts & replenishment · Lot traceability',
    desc: 'Coordinate inventory, production, quality and supplier evidence while keeping product release and safety decisions with authorized plant staff.',
  },
]

const acrossIndustries = [
  {
    title: 'IT & Infrastructure Operations',
    desc: 'Coordinate incident and problem management, cloud drift checks, change coordination and service reliability across your existing estate.',
    href: '/solutions/it-and-infrastructure-operations',
  },
  {
    title: 'Business Process Orchestration',
    desc: 'Connect finance exceptions, approvals and cross-functional case workflows from initiation through verified completion.',
    href: '/solutions/business-process-orchestration',
  },
  {
    title: 'Document & Knowledge Intelligence',
    desc: 'Turn contracts, policies, manuals and case records into traceable, permissioned, decision-ready operational evidence.',
    href: '/solutions/document-and-knowledge-intelligence',
  },
  {
    title: 'Customer & Service Operations',
    desc: 'Connect conversational intake, case orchestration, exception handling and follow-through across approved service channels.',
    href: '/solutions/customer-and-service-operations',
  },
  {
    title: 'Risk & Compliance Operations',
    desc: 'Make control monitoring, policy retrieval, risk assessment support and remediation coordination evidence-driven and accountable.',
    href: '/solutions/risk-and-compliance-operations',
  },
  {
    title: 'Supply Chain & Procurement',
    desc: 'Connect sourcing, purchase-to-pay checks, inventory replenishment and logistics traceability across the value chain.',
    href: '/solutions/supply-chain-and-procurement',
  },
]

const deliveryModels = [
  {
    label: 'Advisory',
    title: 'Build with Nuroen',
    desc: 'Your team adapts the architecture on the Nuroen platform with our experts guiding feasibility, governance and design.',
  },
  {
    label: 'Co-build',
    title: 'Build together',
    desc: 'Your domain experts and engineers build side by side with Nuroen against shared milestones and validation criteria.',
  },
  {
    label: 'Delivered',
    title: 'Built by Nuroen',
    desc: 'Nuroen leads scoped design, implementation and validation tailored to your systems, policies and approvals.',
  },
]

export default function Solutions() {
  return (
    <div data-cs-scope="solutions">
      <section className="phero cs-sol-hero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Solutions
          </div>
          <HeroSignature title="Solutions" eyebrow="Solutions" backHref="/" backLabel="Back to Home" />
          <p className="hero-tagline">Domain-aligned architectures for complete business lifecycles</p>
          <p className="lead">
            Industry and cross-industry architectures that turn platform capabilities into governed
            business workflows.
          </p>
          <div className="ctas" style={{ marginTop: 28 }}>
            <Link className="btn solid" href="/contact">
              Book a workflow demo
            </Link>
            <Link className="btn ghost" href="/solutions/getting-started">
              How to get started
            </Link>
          </div>
          <div className="toc2">
            <a href="#industry">By industry</a>
            <a href="#across">Across industries</a>
            <a href="#models">How solutions are built</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      </section>

      <section className="band ov-band" id="industry">
        <div className="wrap">
          <div className="ov-head">
            <h2>By industry: four core lifecycle hubs</h2>
            <p className="lead">
              Adaptable reference architectures grounded in real industry workflows — not
              one-size-fits-all packaged bots.
            </p>
          </div>

          <MobileSnapStrip className="igrid four" count={industries.length} label="Industry lifecycle hubs">
            {industries.map(item => (
              <Link className="icard" href={item.href} key={item.href}>
                <figure>
                  <Image
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    width={1200}
                    height={687}
                  />
                </figure>
                <div className="ib">
                  <span className="tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p className="ov-modules">{item.modules}</p>
                  <BulletText text={item.desc} />
                  <span className="more">Explore {item.tag}</span>
                </div>
              </Link>
            ))}
          </MobileSnapStrip>
        </div>
      </section>

      <CsBentoBox
        id="across"
        eyebrow="Across Industries"
        heading="Across industries: six horizontal solution categories"
        subtitle="Core operational lifecycles every enterprise runs — including IT incident response and finance exceptions within their broader solution architectures."
        tone="stone"
        layout="asymmetric-6"
        items={acrossIndustries.map(item => ({
          title: item.title,
          body: item.desc,
          href: item.href,
          ctaLabel: 'Explore solution',
        }))}
      />

      <CsEditorialLedger
        id="models"
        eyebrow="Delivery Models"
        heading="Start with an architecture. Adapt it to your business."
        subtitle="Every Nuroen solution begins as a reusable reference architecture adapted to your systems, rules and approvals — alone, with us, or delivered by us."
        tone="cream"
        items={deliveryModels.map(m => ({
          eyebrow: m.label,
          title: m.title,
          body: m.desc,
          href: '/consulting/engagement-models',
        }))}
        callout={{
          title: 'Not sure which workflow to start with?',
          body: 'Follow the four-step discovery path to identify a high-value workflow, assess your environment and plan a governed pilot.',
          href: '/solutions/getting-started',
          ctaLabel: 'Explore Getting Started',
        }}
      />

      <section className="band mist ov-band" id="faq">
        <div className="wrap faq">
          <div className="head" style={{ marginBottom: 24 }}>
            <h2>Frequently asked questions</h2>
          </div>
          <details>
            <summary>What are agentic AI solutions?</summary>
            <p>
              Solutions where specialized agents, deterministic rules and existing systems work on
              connected steps of a business lifecycle around a shared record, with authorized
              people approving what matters.
            </p>
          </details>
          <details>
            <summary>Which industries and horizontal workflows does Nuroen cover?</summary>
            <p>
              Four industry hubs (Banking &amp; Payments, Insurance, Healthcare and Manufacturing)
              plus six cross-industry architectures: IT &amp; Infrastructure Operations, Business
              Process Orchestration, Document &amp; Knowledge Intelligence, Customer &amp; Service
              Operations, Risk &amp; Compliance Operations, and Supply Chain &amp; Procurement.
            </p>
          </details>
          <details>
            <summary>Are these packaged software products?</summary>
            <p>
              No. Each is a domain-aligned reference architecture adapted to your policies,
              approvals and systems of record. Available assets are labelled by actual maturity:
              reference architecture, template, working demo or production-proven implementation.
            </p>
          </details>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
