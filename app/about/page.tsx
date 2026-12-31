import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  Building2,
  Compass,
  Cpu,
  FileCheck2,
  Layers,
  Lock,
  Mail,
  MapPin,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'About Nuroen',
  description:
    'Nuroen is an enterprise technology company for governed AI: platform, industry solutions, consulting, future direction and public roadmap.',
}

const principles = [
  {
    icon: Server,
    title: 'Sovereignty',
    desc: 'Private infrastructure, model flexibility and full control over your enterprise data.',
  },
  {
    icon: ShieldCheck,
    title: 'Governance',
    desc: 'Policy checks, confidence handling and human approval for critical actions.',
  },
  {
    icon: Workflow,
    title: 'Execution',
    desc: 'Agents that carry out structured, end-to-end business workflows.',
  },
  {
    icon: FileCheck2,
    title: 'Accountability',
    desc: 'Recorded decisions, tamper-evident history and reviewable execution evidence.',
  },
]

const pillars = [
  {
    title: 'Platform',
    desc: 'Agent OS, Operations Workbench, Icarus and Icarus Voice — one foundation to build, orchestrate and govern agents.',
    href: '/platform',
  },
  {
    title: 'Solutions',
    desc: 'Industry and cross-industry reference architectures mapped to complete business lifecycles.',
    href: '/solutions',
  },
  {
    title: 'Consulting',
    desc: 'Advisory, co-build, delivered and strategic product development engagements alongside your team.',
    href: '/consulting',
  },
]

const roadmap = [
  {
    phase: '01',
    status: 'Now · Foundation',
    title: 'Governed execution in production',
    icon: Layers,
    active: true,
    items: [
      'Nuroen Agent OS (Available) for building, orchestrating and governing enterprise agents.',
      'ICARUS intelligence and model layer for turning intent into structured workflows.',
      'Runtime governance, human approvals, budgets and downloadable audit logs.',
      'Reference architectures across banking, insurance, healthcare, manufacturing and cross-industry ops.',
      'Hosted on AWS Mumbai with enterprise SSO and vault-backed connectors.',
    ],
  },
  {
    phase: '02',
    status: 'Next · Expanding',
    title: 'Operations, voice & trust readiness',
    icon: Sparkles,
    active: false,
    items: [
      'Operations Workbench (Early Access) for unified visibility, control and operational intelligence.',
      'Icarus Voice (New) expanding talk, phone and live-assist agents into governed workflows.',
      'SOC 2 readiness (initiated November 2026) and EU GDPR Data Processing Agreement drafting.',
      'Public plans, credit packs and expanded Solution Accelerators & Demo Center experiences.',
    ],
  },
  {
    phase: '03',
    status: 'Future · Direction',
    title: 'Sovereign, multi-agent enterprise scale',
    icon: Rocket,
    active: false,
    items: [
      'Deeper sovereign, multi-region, private-cloud and air-gapped on-premises deployment paths.',
      'Richer multi-agent coordination across complex, cross-system enterprise lifecycles.',
      'Continued progression toward broader security and regulatory assurance frameworks.',
      'Selective strategic product development for AI-native platforms and specialized studios.',
    ],
  },
]

const leaders = [
  {
    initials: 'KH',
    name: 'Ketan Hirani',
    role: 'Founder & CEO',
    bio: 'Previously at IBM, Wipro, BMC, ANZ and Micro Focus.',
  },
  {
    initials: 'AP',
    name: 'Anand Swaroop Patial',
    role: 'Co-founder',
    bio: 'Previously at IBM, Kyndryl and Accenture.',
  },
  {
    initials: 'SS',
    name: 'Sandip Sorathia',
    role: 'Co-founder',
    bio: 'Co-building Nuroen’s technology foundation and enterprise platform.',
  },
  {
    initials: 'SS',
    name: 'Salil Shivhare',
    role: 'Chief Business Officer',
    bio: 'Leads sales and alliances.',
  },
]

const ecosystem = [
  {
    icon: Server,
    title: 'Cloud & Infrastructure',
    desc: 'Designed for AWS Mumbai today, with private VPC, multi-region, customer-cloud and on-premises deployment options for Enterprise teams.',
  },
  {
    icon: Lock,
    title: 'Identity, Vaults & Security',
    desc: 'Works with enterprise SSO providers (Azure AD, Okta, Google, Ping) and customer-managed secrets vaults including HashiCorp, AWS and Azure.',
  },
  {
    icon: Cpu,
    title: 'Models & Alliances',
    desc: 'Flexible model routing via ICARUS, bring-your-own-model support on Enterprise, and collaborative technology and consulting partnerships.',
  },
]

export default function About() {
  return (
    <>
      <section className="phero ab-hero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Resources / About Nuroen
          </div>
          <HeroSignature title="About Nuroen" backHref="/" backLabel="Back to Home" />
          <p className="hero-tagline">An enterprise technology company for governed AI</p>
          <p className="lead">
            Nuroen builds the technology for enterprise AI agents, designs solutions for whole
            business lifecycles, and builds them alongside the companies that use them. Our
            promise: your intelligence, your systems, your rules.
          </p>
          <div className="toc2">
            <a href="#beliefs">What we believe</a>
            <a href="#vision">Vision &amp; Roadmap</a>
            <a href="#leadership">Leadership</a>
            <a href="#recognition">Recognition</a>
            <a href="#partners">Ecosystem</a>
            <a href="#careers">Company &amp; Careers</a>
          </div>
        </div>
      </section>

      <section className="band ab-band" id="beliefs">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>We build the technology. We understand the business lifecycle.</h2>
            </div>
            <p className="lead">
              We help enterprises build their own solutions, and where specialised engineering is
              needed, we build alongside them.
            </p>
          </div>

          <div className="ab-principles">
            {principles.map(item => {
              const Icon = item.icon
              return (
                <article key={item.title} className="ab-card">
                  <span className="ab-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              )
            })}
          </div>

          <div className="ab-pillars">
            {pillars.map(p => (
              <Link key={p.title} href={p.href} className="ab-pillar">
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
                <span className="ab-pillar-link">
                  Explore {p.title} <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band ab-band ab-vision" id="vision">
        <div className="wrap">
          <div className="ab-vision-head">
            <span className="ab-dark-pill">
              <Compass size={14} aria-hidden="true" /> Vision &amp; Public Roadmap
            </span>
            <h2>Where Nuroen is going</h2>
            <p className="ab-vision-lead">
              Enterprise AI is moving from isolated chatbots to accountable operational
              infrastructure. Nuroen’s direction is to give regulated and complex organizations one
              governed, sovereign foundation where specialized agents execute real work across
              existing systems — always inside human-defined rules.
            </p>
          </div>

          <div className="ab-roadmap">
            {roadmap.map(stage => {
              const Icon = stage.icon
              return (
                <article
                  key={stage.phase}
                  className={`ab-stage${stage.active ? ' is-now' : ''}`}
                >
                  <div className="ab-stage-top">
                    <span className="ab-stage-status">{stage.status}</span>
                    <span className="ab-stage-num">{stage.phase}</span>
                  </div>
                  <div className="ab-stage-title">
                    <span className="ab-stage-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <h3>{stage.title}</h3>
                  </div>
                  <ul className="ab-stage-list">
                    {stage.items.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>

          <p className="ab-roadmap-note">
            Roadmap themes reflect Nuroen’s current product, governance and deployment direction.
            Priorities and availability evolve alongside enterprise customer requirements.
          </p>
        </div>
      </section>

      <section className="band ab-band" id="leadership">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Built by people who have run enterprise technology</h2>
            </div>
            <p className="lead">
              Our leaders come from IBM, Kyndryl, Accenture, Wipro, BMC, ANZ and Micro Focus.
            </p>
          </div>
          <div className="ab-people">
            {leaders.map(person => (
              <article key={person.name} className="ab-person">
                <div className="ab-avatar">{person.initials}</div>
                <h3>{person.name}</h3>
                <p className="ab-role">{person.role}</p>
                <p className="ab-bio">{person.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist ab-band" id="recognition">
        <div className="wrap">
          <div className="head">
            <h2>Programmes, recognition &amp; trust</h2>
            <p className="lead">
              Backed by enterprise-grade engineering discipline and transparent security status.
            </p>
          </div>

          <div className="ab-rec-grid">
            <article className="ab-rec-card">
              <span className="ab-icon" aria-hidden="true">
                <Award size={20} strokeWidth={1.8} />
              </span>
              <div className="ab-rec-body">
                <div className="ab-rec-top">
                  <h3>Member of NVIDIA Inception</h3>
                  <span className="ab-year">2026</span>
                </div>
                <p>
                  Participating in NVIDIA’s programme supporting startups advancing AI and
                  accelerated computing infrastructure.
                </p>
              </div>
            </article>

            <article className="ab-rec-card">
              <span className="ab-icon" aria-hidden="true">
                <ShieldCheck size={20} strokeWidth={1.8} />
              </span>
              <div className="ab-rec-body">
                <div className="ab-rec-top">
                  <h3>Transparent Trust Posture</h3>
                  <span className="ab-year">Live</span>
                </div>
                <p>
                  AWS Mumbai hosting today, PCI DSS payments via Razorpay, downloadable audit logs,
                  and SOC 2 readiness underway.
                </p>
                <Link href="/trust" className="ab-inline-link">
                  View Trust &amp; Security <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band ab-band" id="partners">
        <div className="wrap">
          <div className="head">
            <h2>Technology &amp; deployment ecosystem</h2>
            <p className="lead">
              Built to integrate into the cloud, identity, vault and model ecosystems enterprises
              already trust.
            </p>
          </div>

          <div className="ab-eco-grid">
            {ecosystem.map(item => {
              const Icon = item.icon
              return (
                <article key={item.title} className="ab-card">
                  <span className="ab-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              )
            })}
          </div>

          <div className="ab-partner-cta">
            <p>Interested in technology, integration or consulting partnerships?</p>
            <Link href="/contact" className="btn ghost">
              Discuss a partnership
            </Link>
          </div>
        </div>
      </section>

      <section className="band mist ab-band ab-band-tight" id="careers">
        <div className="wrap">
          <div className="ab-company-grid">
            <article className="ab-company-card">
              <span className="ab-icon" aria-hidden="true">
                <Building2 size={20} strokeWidth={1.8} />
              </span>
              <h3>Company</h3>
              <p>
                Nuroen AI is a product of <strong>Atlasiops Technologies Private Limited</strong>.
              </p>
              <p className="ab-addr">
                <MapPin size={15} aria-hidden="true" />
                <span>
                  512, Zion Prime, 5th Floor, Near Four Pole Structure, Thaltej, Ahmedabad, Gujarat
                  – 380059, India
                </span>
              </p>
            </article>

            <article className="ab-company-card">
              <span className="ab-icon" aria-hidden="true">
                <Users size={20} strokeWidth={1.8} />
              </span>
              <h3>Careers &amp; Enquiries</h3>
              <p>
                Open roles will be listed here soon. If you build enterprise AI systems, workflow
                architectures or governance software, we’d love to hear from you.
              </p>
              <a className="ab-inline-link" href="mailto:contact@nuroen.ai">
                <Mail size={15} aria-hidden="true" /> contact@nuroen.ai
              </a>
            </article>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
