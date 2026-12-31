import type { Metadata } from 'next'
import Link from 'next/link'
import DashGallery from '@/components/DashGallery'
import BuildStepsScroll from '@/components/BuildStepsScroll'
import CoreProductsNetwork from '@/components/CoreProductsNetwork'
import CapabilitiesArchitecture from '@/components/CapabilitiesArchitecture'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'

export const metadata: Metadata = {
  title: 'Enterprise AI agent platform: Nuroen Platform',
  description:
    'Proprietary technology and capabilities that enable enterprise teams to build, orchestrate, govern and operate AI systems.',
}

export default function Platform() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Platform
          </div>
          <HeroSignature title="Platform" backHref="/" backLabel="Back to Home" />
          <p className="hero-tagline">The enterprise AI agent platform, built for control</p>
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

      <CoreProductsNetwork />

      <section className="band mist ov-band" id="capabilities">
        <div className="wrap">
          <div className="ov-head">
            <h2>Platform capabilities built into every workflow</h2>
            <p className="lead">
              Shared capabilities keep every agent, model call and tool action inside your
              organization’s policies and operating boundaries.
            </p>
          </div>

          <CapabilitiesArchitecture />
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
