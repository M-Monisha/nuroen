import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  FileSearch,
  Headset,
  Scale,
  Server,
  Truck,
  Workflow,
} from 'lucide-react'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import BulletText from '@/components/BulletText'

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
    icon: Server,
    title: 'IT & Infrastructure Operations',
    desc: 'Coordinate incident and problem management, cloud drift checks, change coordination and service reliability across your existing estate.',
    href: '/solutions/it-and-infrastructure-operations',
  },
  {
    icon: Workflow,
    title: 'Business Process Orchestration',
    desc: 'Connect finance exceptions, approvals and cross-functional case workflows from initiation through verified completion.',
    href: '/solutions/business-process-orchestration',
  },
  {
    icon: FileSearch,
    title: 'Document & Knowledge Intelligence',
    desc: 'Turn contracts, policies, manuals and case records into traceable, permissioned, decision-ready operational evidence.',
    href: '/solutions/document-and-knowledge-intelligence',
  },
  {
    icon: Headset,
    title: 'Customer & Service Operations',
    desc: 'Connect conversational intake, case orchestration, exception handling and follow-through across approved service channels.',
    href: '/solutions/customer-and-service-operations',
  },
  {
    icon: Scale,
    title: 'Risk & Compliance Operations',
    desc: 'Make control monitoring, policy retrieval, risk assessment support and remediation coordination evidence-driven and accountable.',
    href: '/solutions/risk-and-compliance-operations',
  },
  {
    icon: Truck,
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
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Solutions
          </div>
          <HeroSignature title="Solutions" backHref="/" backLabel="Back to Home" />
          <p className="hero-tagline">Domain-aligned architectures for complete business lifecycles</p>
          <p className="lead">
            The business and domain layer. Nuroen’s industry and cross-industry solution
            architectures translate platform capabilities into governed workflows adapted to your
            own operating model, policies and systems.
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

          <div className="igrid four">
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
          </div>
        </div>
      </section>

      <section className="band mist ov-band" id="across">
        <div className="wrap">
          <div className="ov-head">
            <h2>Across industries: six horizontal solution categories</h2>
            <p className="lead">
              Core operational lifecycles every enterprise runs — including IT incident response
              and finance exceptions within their broader solution architectures.
            </p>
          </div>

          <div className="ov-grid-3">
            {acrossIndustries.map(item => {
              const Icon = item.icon
              return (
                <Link key={item.href} href={item.href} className="ov-card">
                  <span className="ov-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <h3>{item.title}</h3>
                  <BulletText text={item.desc} />
                  <span className="ov-link">
                    Explore solution <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="band ov-band" id="models">
        <div className="wrap">
          <div className="ov-head">
            <h2>Start with an architecture. Adapt it to your business.</h2>
            <p className="lead">
              Every Nuroen solution begins as a reusable reference architecture adapted to your
              systems, rules and approvals — alone, with us, or delivered by us.
            </p>
          </div>

          <div className="ov-grid-3">
            {deliveryModels.map(m => (
              <Link key={m.label} href="/consulting/engagement-models" className="ov-card">
                <span className="ov-eyebrow">{m.label}</span>
                <h3>{m.title}</h3>
                <BulletText text={m.desc} />
                <span className="ov-link">
                  View engagement models <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="ov-callout">
            <div>
              <strong>Not sure which workflow to start with?</strong>
              <p>
                Follow the four-step discovery path to identify a high-value workflow, assess your
                environment and plan a governed pilot.
              </p>
            </div>
            <Link href="/solutions/getting-started" className="btn solid">
              Explore Getting Started
            </Link>
          </div>
        </div>
      </section>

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
    </>
  )
}
