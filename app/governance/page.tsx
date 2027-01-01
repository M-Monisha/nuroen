import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import HeroSignature from '@/components/HeroSignature'
import {
  EdBand,
  EdCardBoard,
  EdEyebrow,
  EdMatrixSplit,
  EdPillRows,
  EdStatementSplit,
} from '@/components/EditorialSections'

export const metadata: Metadata = {
  title: 'AI governance platform: Runtime Governance | Nuroen',
  description:
    'Freedom levels, approvals, rules checked at run time, spending limits, a kill-switch and a step-by-step record for every AI agent.',
}

export default function Governance() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link> / Platform / Runtime Governance
          </div>
          <HeroSignature eyebrow="Platform" title="Runtime Governance" backHref="/platform" backLabel="Back to Platform" />
          <div className="hs-body">
            <p className="cp-intro">
              You decide what each agent may do, what it may spend and who must approve. The rules are checked at the moment an agent acts, not afterwards, and every step is written down.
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
        eyebrow="Freedom levels"
        heading="Four levels, from manual to full"
        subtitle="Each agent has a freedom level. You raise it only when you are ready."
        cols={4}
        icon="layers"
        items={[
          { eyebrow: 'L0', title: 'Manual', body: 'A person runs every step.', icon: 'user' },
          { eyebrow: 'L1', title: 'Assisted', body: 'The agent suggests; a person acts.', icon: 'compass' },
          {
            eyebrow: 'L2',
            title: 'Policy-gated',
            body: 'The agent acts within policy and stops for approval when risk is high.',
            icon: 'shield',
          },
          {
            eyebrow: 'L3',
            title: 'Full',
            body: 'The agent runs unattended within caps; destructive actions still need approval.',
            icon: 'zap',
          },
        ]}
        footerNote="Level names and descriptions as shown in the Nuroen app (December 2026). Nuroen to confirm the official wording before launch."
      />

      <EdMatrixSplit
        tone="dark"
        eyebrow="Controls"
        heading="Every way you stay in control"
        subtitle="Operational safeguards enforced across execution, spend and review."
        icon="shield"
        items={[
          { title: 'Approval steps', body: 'Important actions pause until a named person approves them.', icon: 'user' },
          {
            title: 'Risk × freedom gate',
            body: 'Which risk levels stop an agent at each freedom level.',
            icon: 'scale',
          },
          { title: 'Rules at run time', body: 'Your policies are checked the moment an agent acts.', icon: 'zap' },
          {
            title: 'Spending limits and hard caps',
            body: 'A budget for each agent and upper limits no agent can exceed.',
            icon: 'database',
          },
          {
            title: 'Kill-switch',
            body: 'Stop every agent in a workspace, or any single agent, instantly.',
            icon: 'lock',
          },
          {
            title: 'Step-by-step record',
            body: "A record built so past entries can't be quietly changed, downloadable for your security team.",
            icon: 'file',
          },
        ]}
      />

      <EdPillRows
        tone="stone"
        eyebrow="Industry guardrail packs"
        heading="Precautions for regulated work, applied per agent"
        subtitle="Packs stack with your own policy controls."
        icon="scale"
        items={[
          { title: 'PHI', body: 'Healthcare — Precautions for patient health information.', icon: 'shield' },
          { title: 'SOX', body: 'Finance — Precautions for financial reporting controls.', icon: 'scale' },
          {
            title: 'GDPR',
            body: 'Public sector — Precautions for personal data under EU privacy law.',
            icon: 'lock',
          },
        ]}
        footerNote="Guardrail packs apply precautions; they are not certifications. See Trust & Security for certification status."
      />

      <section className="scene dark" id="ledger" data-scene aria-label="Example of a recorded agent action">
        <div className="stage">
          <div className="wrap">
            <div>
              <EdEyebrow label="Accountability" icon="eye" />
              <h2 style={{ marginTop: 14 }}>Every step, on the record</h2>
              <p className="lead" style={{ marginTop: 18 }}>
                When an auditor asks what an agent did and who allowed it, the answer is already written down, in order, with evidence.
              </p>
            </div>
            <div>
              <Image
                className="shot"
                src="/img/app/dark-05.webp"
                alt="Audit trail of a run, sample data"
                width={2880}
                height={1800}
                sizes="(max-width:900px) 90vw, 55vw"
              />
              <p className="note">Illustrative example, not customer data.</p>
            </div>
          </div>
        </div>
      </section>

      <EdStatementSplit
        tone="cream"
        eyebrow="Human in the loop"
        heading="Human-in-the-loop AI, designed in rather than bolted on"
        icon="user"
        paragraphs={[
          'Human-in-the-loop AI means a person reviews or approves certain AI actions before they take effect. Most companies agree with the idea; the difficulty is making it work at scale without slowing everything down.',
          'Nuroen does it with freedom levels and a risk-by-freedom gate: you decide which risk levels stop an agent at each level of freedom. Low-risk steps flow; high-risk ones wait for the named approver. Every decision is recorded with who made it and when.',
        ]}
        cta={
          <Link className="btn ghost" href="/trust">
            See Trust &amp; Security
          </Link>
        }
      />

      <EdBand tone="stone" id="faq">
        <div className="faq">
          <div style={{ marginBottom: 24 }}>
            <EdEyebrow label="FAQ" icon="compass" />
            <h2 className="ed-h2">Frequently asked questions</h2>
          </div>
          <details>
            <summary>What is an AI governance platform?</summary>
            <p>
              Software that lets a company set and enforce rules for its AI systems: what they may do, who approves what, spending limits, and a record for audit. Nuroen builds governance into the agent platform itself.
            </p>
          </details>
          <details>
            <summary>What does human in the loop mean?</summary>
            <p>A person reviews or approves certain AI actions before they take effect.</p>
          </details>
          <details>
            <summary>Can we stop an agent immediately?</summary>
            <p>Yes. The kill-switch stops every agent in a workspace, or any single agent, instantly.</p>
          </details>
          <details>
            <summary>Are guardrail packs certifications?</summary>
            <p>
              No. Packs such as PHI, SOX and GDPR apply precautions. Certification status is on the Trust &amp; Security page.
            </p>
          </details>
        </div>
      </EdBand>

      <CtaBand
        heading="Show your risk team the record before they ask."
        body="We'll walk your security and audit leads through approvals, freedom levels and the record, on a workflow of your choice."
      />
    </>
  )
}
