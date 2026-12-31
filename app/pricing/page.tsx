import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Cpu,
  Layers,
  Mic,
  User,
  Users,
  Wrench,
} from 'lucide-react'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'AI agent pricing: Enterprise, SaaS & B2C routes | Nuroen',
  description:
    'Nuroen pricing is structured into three routes: Enterprise (custom quotes), SaaS for small businesses (coming soon), and B2C for individuals (coming soon), including product-specific pricing for Agent OS and Operations Workbench.',
}

const routes = [
  {
    id: 'enterprise',
    name: 'Enterprise route',
    badge: 'Custom quotes',
    audience: 'For large and regulated organizations',
    icon: Building2,
    dark: true,
    summary:
      'Tailored agreements scoped to your deployment model, compliance obligations, volumes and SLAs.',
    features: [
      'Custom capacity, credits and contractual SLA',
      'Private VPC, own-cloud, on-premises or offline deployment',
      'Bring your own models and providers',
      'Enterprise SSO, secrets vault integration and audit logs',
      'Dedicated governance controls and solution engineering',
    ],
    footerLabel: 'Enterprise pricing',
    footerValue: 'Custom quote',
    href: '/contact',
    linkText: 'Request a custom quote',
  },
  {
    id: 'saas',
    name: 'SaaS route',
    badge: 'Coming soon',
    audience: 'For small businesses & growing teams',
    icon: Users,
    dark: false,
    summary:
      'Managed cloud pricing for teams running governed workflows and product-specific tools without custom infrastructure.',
    features: [
      'Hosted on Nuroen cloud (AWS Mumbai)',
      'Shared team workspaces and multi-agent workflows',
      'Product-specific plans (e.g. Agent OS & Operations Workbench)',
      'Monthly credit allowances with optional top-ups',
      'Built-in approvals, audit records and budget limits',
    ],
    footerLabel: 'SaaS pricing',
    footerValue: 'Coming soon',
  },
  {
    id: 'b2c',
    name: 'B2C route',
    badge: 'Coming soon',
    audience: 'For individuals, solo builders & evaluators',
    icon: User,
    dark: false,
    summary:
      'Simple individual pricing for exploring Agent OS, prototyping workflows and running personal automations.',
    features: [
      'Self-serve personal workspace',
      'Accessible entry tier for building and testing agents',
      'Clear usage limits and spend protection',
      'Optional credit packs when usage grows',
      'Seamless upgrade path into the SaaS route',
    ],
    footerLabel: 'B2C pricing',
    footerValue: 'Coming soon',
  },
]

const products = [
  {
    icon: Layers,
    name: 'Agent OS',
    status: 'Available',
    desc: 'Build, orchestrate, govern and deploy enterprise AI agents.',
    href: '/platform/agent-os',
    tiers: [
      { route: 'B2C', value: 'Coming soon' },
      { route: 'SaaS', value: 'Coming soon' },
      { route: 'Enterprise', value: 'Custom quote' },
    ],
  },
  {
    icon: Wrench,
    name: 'Operations Workbench',
    status: 'Early Access',
    desc: 'Operational intelligence, visibility and management for running workflows.',
    href: '/platform/ops-workbench',
    tiers: [
      { route: 'SaaS', value: 'Coming soon' },
      { route: 'Enterprise', value: 'Custom quote' },
    ],
  },
  {
    icon: Cpu,
    name: 'Icarus',
    status: 'Core layer',
    desc: 'Nuroen’s intelligence and model layer powering routing and workflow execution.',
    href: '/platform/icarus',
    tiers: [
      { route: 'B2C / SaaS', value: 'Bundled · Coming soon' },
      { route: 'Enterprise', value: 'Custom quote (BYOM)' },
    ],
  },
  {
    icon: Mic,
    name: 'Icarus Voice',
    status: 'New',
    desc: 'Voice agents for talk, phone and live assist connected to governed workflows.',
    href: '/platform/icarus-voice',
    tiers: [
      { route: 'SaaS', value: 'Coming soon' },
      { route: 'Enterprise', value: 'Custom quote' },
    ],
  },
]

export default function Pricing() {
  return (
    <>
      <section className="phero pr-hero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Pricing
          </div>
          <HeroSignature title="Pricing" backHref="/" backLabel="Back to Home" />
          <p className="hero-tagline">Pricing by adoption route</p>
          <p className="lead">
            Nuroen separates pricing into three clear routes — Enterprise for custom deployments,
            SaaS for small businesses, and B2C for individuals — so every team sees only what
            applies to them.
          </p>
          <div className="toc2">
            <a href="#enterprise">Enterprise route</a>
            <a href="#saas">SaaS route</a>
            <a href="#b2c">B2C route</a>
            <a href="#products">Product-specific pricing</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      </section>

      <section className="band pr-band" id="routes">
        <div className="wrap">
          <div className="pr-head">
            <span className="pr-pill">
              <Clock size={13} aria-hidden="true" /> Public SaaS &amp; B2C pricing coming soon
            </span>
            <h2>Three clear pricing routes</h2>
            <p className="lead">
              Enterprises receive custom quotes. Public pricing for SaaS and B2C routes is being
              finalized and will be listed directly under each route below.
            </p>
          </div>

          <div className="pr-routes">
            {routes.map(route => {
              const Icon = route.icon
              return (
                <article
                  key={route.id}
                  id={route.id}
                  className={`pr-route${route.dark ? ' is-ent' : ''}`}
                >
                  <div className="pr-route-top">
                    <span className="pr-route-icon" aria-hidden="true">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                    <span className="pr-route-badge">{route.badge}</span>
                  </div>

                  <div>
                    <h3>{route.name}</h3>
                    <p className="pr-route-aud">{route.audience}</p>
                    <p className="pr-route-sum">{route.summary}</p>
                  </div>

                  <ul className="pr-route-list">
                    {route.features.map(item => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pr-route-foot">
                    <div>
                      <span className="pr-foot-lbl">{route.footerLabel}</span>
                      <strong>{route.footerValue}</strong>
                    </div>
                    {route.href && route.linkText && (
                      <Link href={route.href} className="pr-route-link">
                        {route.linkText} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="band mist pr-band" id="products">
        <div className="wrap">
          <div className="pr-head">
            <h2>Product-specific pricing</h2>
            <p className="lead">
              How each Nuroen product maps across the Enterprise, SaaS and B2C routes.
            </p>
          </div>

          <div className="pr-products">
            {products.map(product => {
              const Icon = product.icon
              return (
                <article key={product.name} className="pr-prod">
                  <div className="pr-prod-top">
                    <span className="pr-route-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <span className="pr-prod-status">{product.status}</span>
                  </div>

                  <div>
                    <h3>
                      <Link href={product.href}>{product.name}</Link>
                    </h3>
                    <p className="pr-prod-desc">{product.desc}</p>
                  </div>

                  <dl className="pr-prod-tiers">
                    {product.tiers.map(t => (
                      <div key={t.route}>
                        <dt>{t.route}</dt>
                        <dd>{t.value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="band pr-band" id="faq">
        <div className="wrap faq">
          <div className="head" style={{ marginBottom: 24 }}>
            <h2>Frequently asked questions</h2>
          </div>
          <details>
            <summary>Why is pricing divided into Enterprise, SaaS and B2C routes?</summary>
            <p>
              Individual builders, small businesses and large enterprises buy and deploy AI very
              differently. Separating B2C, SaaS and Enterprise keeps self-serve rates clear while
              letting enterprises scope custom infrastructure, governance and SLAs.
            </p>
          </details>
          <details>
            <summary>When will SaaS and B2C prices be published?</summary>
            <p>
              Public SaaS and B2C pricing — including product-specific rates for Agent OS and
              Operations Workbench — is coming soon and will be listed directly under each route.
            </p>
          </details>
          <details>
            <summary>How is Operations Workbench priced?</summary>
            <p>
              Operations Workbench is currently in Early Access and will carry dedicated pricing
              under the SaaS route, with custom scoping included under the Enterprise route.
            </p>
          </details>
          <details>
            <summary>How do enterprises get a quote?</summary>
            <p>
              Enterprise pricing is quoted per deployment based on required products, hosting model
              (private cloud, own cloud or on-premises), model providers, seats and SLA terms.
            </p>
          </details>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
