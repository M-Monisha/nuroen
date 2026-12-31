import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Cpu,
  GitBranch,
  Layers,
  Lock,
  Mic,
  Plug,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import DashGallery from '@/components/DashGallery'
import BuildStepsScroll from '@/components/BuildStepsScroll'
import CtaBand from '@/components/CtaBand'

export const metadata: Metadata = {
  title: 'Enterprise AI agent platform: Nuroen Platform',
  description:
    'Proprietary technology and capabilities that enable enterprise teams to build, orchestrate, govern and operate AI systems.',
}

const coreProducts = [
  {
    icon: Layers,
    name: 'Nuroen Agent OS',
    status: 'Available',
    available: true,
    headline: 'Build, govern and operate enterprise AI agents.',
    desc: 'The enterprise foundation for turning AI capabilities into controlled business execution — design agents around real tasks, connect knowledge and systems, and govern every run.',
    href: '/platform/agent-os',
  },
  {
    icon: Wrench,
    name: 'Operations Workbench',
    status: 'Early Access',
    available: false,
    headline: 'A unified workbench for enterprise operations.',
    desc: 'Move from fragmented operational signals to coordinated investigation, decisions and controlled actions alongside your existing monitoring and ITSM systems.',
    href: '/platform/ops-workbench',
  },
  {
    icon: Cpu,
    name: 'ICARUS',
    status: 'Core model layer',
    available: false,
    headline: 'A native enterprise AI model, built for execution.',
    desc: 'Designed around a Qwen3 32B-class foundation for structured reasoning, schema-bound workflows and grounded outputs on enterprise-controlled infrastructure.',
    href: '/platform/icarus',
  },
  {
    icon: Mic,
    name: 'Icarus Voice',
    status: 'New',
    available: false,
    headline: 'Turn conversations into governed enterprise workflows.',
    desc: 'Connect spoken interactions — talk, phone and live assist — with structured validation, enterprise workflows, permitted actions and human handoff.',
    href: '/platform/icarus-voice',
  },
]

const capabilities = [
  {
    icon: Sparkles,
    name: 'Builder & Studio',
    desc: 'Design agents around the way work actually happens — define instructions, knowledge, tools, workflows and tests before release.',
    href: '/platform/builder-and-studio',
  },
  {
    icon: GitBranch,
    name: 'Orchestration',
    desc: 'Coordinate specialist agents, deterministic business rules, shared case context and human reviewers around one outcome.',
    href: '/platform/orchestration',
  },
  {
    icon: ShieldCheck,
    name: 'Runtime Governance',
    desc: 'Evaluate every proposed action against scope, confidence, policy, human approval, budget and audit controls while work is underway.',
    href: '/platform/runtime-governance',
  },
  {
    icon: Plug,
    name: 'Integrations',
    desc: 'Connect agentic workflows to CRM, ERP, ticketing, data platforms and knowledge repositories with explicit read/write permissions.',
    href: '/platform/integrations',
  },
  {
    icon: Server,
    name: 'Deploy & Sovereignty',
    desc: 'Choose managed SaaS, dedicated environments, self-hosted or restricted deployments aligned with data and model residency.',
    href: '/platform/deploy-and-sovereignty',
  },
  {
    icon: Lock,
    name: 'Trust & Security',
    desc: 'Design identity boundaries, data protection, action separation, untrusted-input defense and execution evidence across the lifecycle.',
    href: '/platform/trust-and-security',
  },
]

export default function Platform() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Platform
          </div>
          <h1>The enterprise AI agent platform, built for control</h1>
          <p className="lead">
            The technology foundation. Nuroen Agent OS and associated capabilities enable
            enterprises to build, orchestrate, govern, deploy and operate intelligent systems on
            their terms.
          </p>
          <div className="ctas" style={{ marginTop: 28 }}>
            <Link className="btn solid" href="/contact">
              Book a workflow demo
            </Link>
            <Link className="btn ghost" href="/platform/runtime-governance">
              How governance works
            </Link>
          </div>
          <div className="toc2">
            <a href="#products">Core Technology</a>
            <a href="#capabilities">Platform Capabilities</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      </section>

      <DashGallery />

      <section className="band ov-band" id="products">
        <div className="wrap">
          <div className="ov-head">
            <h2>Core technology, one foundation</h2>
            <p className="lead">
              Four integrated products turning enterprise AI requirements into governed, observable
              execution.
            </p>
          </div>

          <div className="ov-grid-2">
            {coreProducts.map(item => {
              const Icon = item.icon
              return (
                <Link key={item.name} href={item.href} className="ov-card">
                  <div className="ov-card-top">
                    <span className="ov-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className={`ov-badge${item.available ? ' is-avail' : ''}`}>
                      {item.status}
                    </span>
                  </div>
                  <span className="ov-eyebrow">{item.name}</span>
                  <h3>{item.headline}</h3>
                  <p>{item.desc}</p>
                  <span className="ov-link">
                    Explore {item.name} <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="band mist ov-band" id="capabilities">
        <div className="wrap">
          <div className="ov-head">
            <h2>Platform capabilities built into every workflow</h2>
            <p className="lead">
              Shared capabilities keep every agent, model call and tool action inside your
              organization’s policies and operating boundaries.
            </p>
          </div>

          <div className="ov-grid-3">
            {capabilities.map(cap => {
              const Icon = cap.icon
              return (
                <Link key={cap.name} href={cap.href} className="ov-card">
                  <span className="ov-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <h3>{cap.name}</h3>
                  <p>{cap.desc}</p>
                  <span className="ov-link">
                    Explore <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <div id="how-it-works">
        <BuildStepsScroll />
      </div>

      <section className="band mist ov-band" id="faq">
        <div className="wrap faq">
          <div className="head" style={{ marginBottom: 24 }}>
            <h2>Frequently asked questions</h2>
          </div>
          <details>
            <summary>What is an enterprise AI agent platform?</summary>
            <p>
              Software for building, running and controlling AI agents across a company&apos;s
              systems. An enterprise platform adds company login, permissions, approvals, spending
              limits, a full record of every step and a choice of where it runs.
            </p>
          </details>
          <details>
            <summary>How is Nuroen different from a chatbot builder?</summary>
            <p>
              Chatbots answer questions. Nuroen agents carry out work across your systems, so the
              platform is built around control: freedom levels, approvals, rules checked at runtime
              and a step-by-step record.
            </p>
          </details>
          <details>
            <summary>Do we need developers to use it?</summary>
            <p>
              Business teams can define process requirements, outcomes and acceptance criteria in
              Builder &amp; Studio, while technical teams configure integrations, evaluate behavior
              and review deployment readiness.
            </p>
          </details>
          <details>
            <summary>Where does Nuroen run?</summary>
            <p>
              Options include managed SaaS, dedicated environments, self-hosted deployments within
              enterprise-controlled infrastructure, and restricted or air-gapped evaluations on the
              Enterprise plan.
            </p>
          </details>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
