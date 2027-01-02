import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Compass,
  GitBranch,
  Plug,
  Rocket,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import { CsEditorialLedger, CsSteppedModels } from '@/components/CsLayouts'

export const metadata: Metadata = {
  title: 'Agentic AI consulting & strategic product development | Nuroen',
  description:
    'Selective solution consulting and strategic product development, supporting enterprises from advisory through co-build and delivered engagements.',
}

const services = [
  {
    icon: Compass,
    title: 'Solution architecture & workflow design',
    desc: 'Convert complex operational requirements into implementable, governed solution designs covering agents, deterministic rules, integrations and human approvals.',
    href: '/consulting/solution-architecture-and-workflow-design',
  },
  {
    icon: GitBranch,
    title: 'Multi-agent system design',
    desc: 'Define role decomposition, shared case context, input/output contracts, decision boundaries and exception recovery without unnecessary complexity.',
    href: '/consulting/multi-agent-system-design',
  },
  {
    icon: Plug,
    title: 'Enterprise integration',
    desc: 'Translate real system interfaces into controlled, testable connections with explicit service identities, permissions and read/write contracts.',
    href: '/consulting/enterprise-integration',
  },
  {
    icon: ShieldCheck,
    title: 'POC to production',
    desc: 'Move beyond demonstrations through stage-gated validation of business value, technical assumptions, exception paths and operational readiness.',
    href: '/consulting/poc-to-production',
  },
  {
    icon: Rocket,
    title: 'Deployment & rollout',
    desc: 'Operationalize validated workflows with environment fit, runbooks, staged rollout plans, rollback procedures and team enablement.',
    href: '/consulting/deployment-and-rollout',
  },
]

const productFocus = [
  'AI-native products',
  'Specialized technology platforms',
  'Developer tools and studios',
  'Research-to-product transformation',
]

const models = [
  {
    label: 'Advisory',
    title: 'Guide your internal team',
    desc: 'Architecture, technical guidance and independent design reviews for teams retaining implementation ownership.',
  },
  {
    label: 'Co-build',
    title: 'Build side by side',
    desc: 'Combine your domain knowledge and internal engineering resources with Nuroen’s platform and solution expertise.',
  },
  {
    label: 'Delivered',
    title: 'End-to-end scoped delivery',
    desc: 'Nuroen leads scoped design, implementation and validation against agreed requirements, with handover defined up front.',
  },
]

export default function Consulting() {
  return (
    <div data-cs-scope="consulting">
      <section className="phero cs-con-hero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Consulting
          </div>
          <HeroSignature title="Consulting" eyebrow="Consulting" backHref="/" backLabel="Back to Home" />
          <p className="hero-tagline">Enterprise solutions and strategic products, delivered on Nuroen</p>
          <p className="lead">
            Assess the challenge, design the architecture, connect your systems and validate the
            workflow, alongside your teams.
          </p>
          <div className="ctas">
            <Link className="btn solid" href="/contact">
              Discuss an engagement
            </Link>
            <Link className="btn ghost" href="/consulting/engagement-models">
              Explore engagement models
            </Link>
          </div>
          <div className="toc2">
            <a href="#services">Consulting services</a>
            <a href="#product-development">Strategic Product Development</a>
            <a href="#models">Engagement models</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      </section>

      <CsEditorialLedger
        id="services"
        eyebrow="Consulting Services"
        heading="Five services, from architecture to rollout"
        subtitle="Every engagement starts with the business problem, your existing systems and your decision-making authority — not the technology alone."
        tone="cream"
        featureFirst
        items={services.map(svc => ({
          title: svc.title,
          body: svc.desc,
          href: svc.href,
        }))}
        callout={{
          title: 'Not sure where to begin?',
          body: 'Use our four-step discovery guide to scope a recurring workflow, assess your environment and plan a governed pilot before committing to a build.',
          href: '/solutions/getting-started',
          ctaLabel: 'Explore Getting started',
        }}
      />

      <section className="band ov-band cs-spd-band" id="product-development">
        <div className="wrap">
          <article className="ov-dark-card cs-spd-box">
            <div className="ov-dark-main">
              <span className="ov-dark-pill">
                <Sparkles size={13} aria-hidden="true" /> Strategic Product Development
              </span>
              <h2>Turn ambitious technology ideas into differentiated products.</h2>
              <p>
                Beyond platform implementations, Nuroen selectively collaborates with organizations
                to conceptualize, architect, validate and develop products where intelligence,
                specialized capabilities and complex business requirements converge.
              </p>
              <Link
                className="btn ov-dark-btn"
                href="/consulting/strategic-product-development"
              >
                Explore Strategic Product Development
              </Link>
            </div>
            <ul className="ov-dark-list cs-spd-grid">
              {productFocus.map((item, i) => (
                <li key={item}>
                  <span>0{i + 1}</span>
                  <strong>{item}</strong>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <CsSteppedModels
        id="models"
        eyebrow="Engagement Models"
        heading="Advisory, co-build or delivered"
        subtitle="Choose how you want to work with Nuroen based on internal capability, governance requirements and how much implementation ownership you want to retain."
        tone="stone"
        items={models.map(m => ({
          eyebrow: m.label,
          title: m.title,
          body: m.desc,
          href: '/consulting/engagement-models',
          ctaLabel: 'Compare models',
        }))}
      />

      <section className="band ov-band" id="faq">
        <div className="wrap faq">
          <div className="head" style={{ marginBottom: 24 }}>
            <h2>Frequently asked questions</h2>
          </div>
          <details>
            <summary>What do Nuroen consulting engagements include?</summary>
            <p>
              Solution architecture and workflow design, multi-agent system design, enterprise
              integration, POC to production, deployment and rollout, and selective strategic
              product development.
            </p>
          </details>
          <details>
            <summary>Do we have to use consulting to adopt Agent OS?</summary>
            <p>
              No. Agent OS and available solution accelerators give teams a separate self-build
              path. Consulting is optional and can be introduced where architecture, integration or
              deployment expertise is needed.
            </p>
          </details>
          <details>
            <summary>How is Strategic Product Development different from outsourcing?</summary>
            <p>
              We prioritize collaborations where Nuroen’s AI platform, architectural capabilities
              and expertise contribute directly to the product’s value proposition, rather than
              general-purpose software outsourcing.
            </p>
          </details>
          <details>
            <summary>Who owns the solution afterwards?</summary>
            <p>
              In Advisory and Co-build engagements, ownership and handover are aligned with your
              internal team. In Delivered engagements, deployment, operations, IP and support terms
              are defined in the agreement.
            </p>
          </details>
        </div>
      </section>

      <CtaBand heading="Tell us the workflow. We'll propose the engagement." />
    </div>
  )
}
