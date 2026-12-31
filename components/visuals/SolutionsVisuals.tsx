import { CheckCircle2, FileSearch, Headset, Scale, Server, ShieldCheck, Truck, UserCheck, Workflow } from 'lucide-react'

function Lane({ title, steps, note }: { title: string; steps: string[]; note?: string }) {
  return (
    <div className="pv-lane">
      <div className="pv-lane-head">
        <strong>{title}</strong>
        {note && <span>{note}</span>}
      </div>
      <div className="pv-lane-steps">
        {steps.map((s, i) => (
          <div className="pv-lane-step" key={s}>
            <em>0{i + 1}</em>
            <span>{s}</span>
            {i < steps.length - 1 && <i aria-hidden="true">→</i>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* 1. /solutions/banking-and-payments */
export function BankingVisual() {
  return (
    <div className="pv-shell" role="img" aria-label="Banking and Payments lending and cards lifecycle workflows">
      <div className="pv-bar">
        <span className="pv-tag">Banking &amp; Payments Lifecycles</span>
        <span className="pv-sub-tag">Human authority preserved on credit &amp; payment decisions</span>
      </div>
      <div className="pv-lanes">
        <Lane
          title="Lending & credit"
          steps={['Origination', 'Document & evidence check', 'Policy evaluation', 'Credit-officer decision', 'Servicing & collections']}
        />
        <Lane
          title="Cards & payments"
          steps={['Issuance & servicing', 'Exception & dispute intake', 'Rule reconciliation', 'Authorized disposition', 'Verified update']}
        />
      </div>
    </div>
  )
}

/* 2. /solutions/insurance */
export function InsuranceVisual() {
  return (
    <div className="pv-shell" role="img" aria-label="Insurance underwriting and claims parallel workflows">
      <div className="pv-bar">
        <span className="pv-tag">Insurance Workflows</span>
        <span className="pv-sub-tag">Underwriting &amp; claims review checkpoints</span>
      </div>
      <div className="pv-lanes">
        <Lane
          title="Underwriting"
          steps={['Submission intake', 'Missing-info check', 'Guidance & evidence', 'Review package', 'Underwriter decision']}
        />
        <Lane
          title="Claims"
          steps={['Claim intake', 'Coverage & records', 'Discrepancy routing', 'Evidence summary', 'Authorized settlement']}
        />
      </div>
    </div>
  )
}

/* 3. /solutions/healthcare */
export function HealthcareVisual() {
  return (
    <div className="pv-shell" role="img" aria-label="Healthcare administrative and revenue workflow diagram">
      <div className="pv-bar">
        <span className="pv-tag">Administrative &amp; Revenue Flows</span>
        <span className="pv-sub-tag">Clinical decisions remain with qualified professionals</span>
      </div>
      <div className="pv-lanes">
        <Lane
          title="Clinic operations"
          steps={['Patient intake', 'Scheduling & referrals', 'Documentation check', 'Staff review', 'Confirmed update']}
        />
        <Lane
          title="Claims, TPA & revenue"
          steps={['Auth / claim prep', 'Record reconciliation', 'Gap identification', 'Denial follow-up', 'Payer / TPA review']}
        />
      </div>
    </div>
  )
}

/* 4. /solutions/manufacturing */
export function ManufacturingVisual() {
  return (
    <div className="pv-shell" role="img" aria-label="Manufacturing replenishment and lot traceability flows">
      <div className="pv-bar">
        <span className="pv-tag">Manufacturing Reference Flows</span>
        <span className="pv-sub-tag">Product release &amp; safety decisions stay with plant staff</span>
      </div>
      <div className="pv-lanes">
        <Lane
          title="C-parts & replenishment"
          steps={['Consumption signal', 'Point-of-use stock', 'Supplier check', 'Reorder proposal', 'Authorized PO']}
        />
        <Lane
          title="Lot traceability"
          steps={['Raw material lot', 'Production & process', 'Quality records', 'Discrepancy route', 'Plant review']}
        />
      </div>
    </div>
  )
}

/* 5. /solutions/it-and-infrastructure-operations */
export function ItOpsVisual() {
  const steps = ['Operational event', 'Telemetry & assets', 'Investigate & prioritize', 'Propose response', 'Policy & approval', 'Verify state']
  return (
    <div className="pv-shell" role="img" aria-label="IT operations signal to verified outcome workflow">
      <div className="pv-bar">
        <span className="pv-tag"><Server size={13} aria-hidden="true" /> Signal to Verified Outcome</span>
        <span className="pv-sub-tag">Read, recommendation &amp; action permissions separated</span>
      </div>
      <div className="pv-gates">
        {steps.map((s, i) => (
          <span className={`pv-gate${i === 4 ? ' is-solid' : ''}`} key={s}><em>0{i + 1}</em> {s}</span>
        ))}
      </div>
    </div>
  )
}

/* 6. /solutions/business-process-orchestration */
export function BpoVisual() {
  return (
    <div className="pv-shell" role="img" aria-label="Cross-functional business process swimlane">
      <div className="pv-bar">
        <span className="pv-tag"><Workflow size={13} aria-hidden="true" /> Cross-Functional Swimlane</span>
        <span className="pv-sub-tag">Segregation of duties &amp; duplicate-action safeguards</span>
      </div>
      <div className="pv-lanes">
        <Lane title="Case & systems" steps={['Business event', 'Shared case record', 'Eligible rule checks', 'Approved update', 'Verified outcome']} />
        <Lane title="Controls & review" steps={['Policy threshold', 'Exception packet', 'Authorized reviewer', 'Decision recorded']} />
      </div>
    </div>
  )
}

/* 7. /solutions/document-and-knowledge-intelligence */
export function DocIntelVisual() {
  const steps = ['Authorized intake', 'Classify & extract', 'Evidence check', 'Surface conflicts', 'Human validation', 'Consuming workflow']
  return (
    <div className="pv-shell" role="img" aria-label="Document intake to validated operational evidence pipeline">
      <div className="pv-bar">
        <span className="pv-tag"><FileSearch size={13} aria-hidden="true" /> Document to Decision-Ready Evidence</span>
        <span className="pv-sub-tag">Permissioned retrieval · Source references</span>
      </div>
      <div className="pv-gates">
        {steps.map((s, i) => (
          <span className={`pv-gate${i === 4 ? ' is-solid' : ''}`} key={s}><em>0{i + 1}</em> {s}</span>
        ))}
      </div>
    </div>
  )
}

/* 8. /solutions/customer-and-service-operations */
export function CustomerServiceVisual() {
  const steps = ['Request intake', 'Identity & consent', 'Context retrieval', 'Permitted action', 'Human escalation', 'Verified closure']
  return (
    <div className="pv-shell" role="img" aria-label="Customer conversation to verified service resolution journey">
      <div className="pv-bar">
        <span className="pv-tag"><Headset size={13} aria-hidden="true" /> Interaction to Resolution</span>
        <span className="pv-sub-tag">Sensitive actions require explicit authorization</span>
      </div>
      <div className="pv-gates">
        {steps.map((s, i) => (
          <span className={`pv-gate${i === 4 ? ' is-solid' : ''}`} key={s}><em>0{i + 1}</em> {s}</span>
        ))}
      </div>
    </div>
  )
}

/* 9. /solutions/risk-and-compliance-operations */
export function RiskComplianceVisual() {
  const steps = ['Obligation / control', 'Authorized evidence', 'Criteria check', 'Flag exceptions', 'Owner review', 'Remediation & audit']
  return (
    <div className="pv-shell" role="img" aria-label="Risk and compliance obligation to accountable resolution flow">
      <div className="pv-bar">
        <span className="pv-tag"><Scale size={13} aria-hidden="true" /> Obligation to Accountable Resolution</span>
        <span className="pv-sub-tag">Risk, compliance &amp; legal retain disposition authority</span>
      </div>
      <div className="pv-gates">
        {steps.map((s, i) => (
          <span className={`pv-gate${i === 4 ? ' is-solid' : ''}`} key={s}><em>0{i + 1}</em> {s}</span>
        ))}
      </div>
    </div>
  )
}

/* 10. /solutions/supply-chain-and-procurement */
export function SupplyChainVisual() {
  const steps = ['Demand / exception', 'Supplier & stock context', 'Business rules', 'Recommendation', 'Spend approval', 'Update & verify']
  return (
    <div className="pv-shell" role="img" aria-label="Supply chain demand to verified fulfilment lifecycle">
      <div className="pv-bar">
        <span className="pv-tag"><Truck size={13} aria-hidden="true" /> Demand to Verified Fulfilment</span>
        <span className="pv-sub-tag">Supplier awards &amp; commitments stay authorized</span>
      </div>
      <div className="pv-gates">
        {steps.map((s, i) => (
          <span className={`pv-gate${i === 4 ? ' is-solid' : ''}`} key={s}><em>0{i + 1}</em> {s}</span>
        ))}
      </div>
    </div>
  )
}

/* 11. /solutions/getting-started */
export function GettingStartedVisual() {
  const steps = [
    { num: '01', title: 'Identify workflow', desc: 'Recurring task with clear owner & outcome' },
    { num: '02', title: 'Assess environment', desc: 'Systems, rules, data & permissions' },
    { num: '03', title: 'Design & validate', desc: 'Blueprint, demo, POC or POT' },
    { num: '04', title: 'Prepare rollout', desc: 'Exceptions, controls & responsibilities' },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Four-step discovery to implementation journey">
      <div className="pv-bar">
        <span className="pv-tag"><CheckCircle2 size={13} aria-hidden="true" /> Discovery-to-Rollout Journey</span>
        <span className="pv-sub-tag">Reference architectures · Templates · Demos</span>
      </div>
      <div className="pv-grid-4">
        {steps.map((s, i) => (
          <div className={`pv-node-card${i === 0 ? ' is-solid' : ''}`} key={s.num}>
            <span className="pv-num">{s.num}</span>
            <strong>{s.title}</strong>
            <span>{s.desc}</span>
            {i < steps.length - 1 && <i className="pv-arrow-h" aria-hidden="true">→</i>}
          </div>
        ))}
      </div>
      <div className="pv-foundation">
        <ShieldCheck size={14} aria-hidden="true" />
        <span>Entry paths: Industry reference architecture · Architecture consultation · Self-build on Agent OS</span>
      </div>
    </div>
  )
}
