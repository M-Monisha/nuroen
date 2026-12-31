import { Compass, GitBranch, Plug, ShieldCheck, UserCheck } from 'lucide-react'

/* 1. /consulting/solution-architecture-and-workflow-design */
export function ArchitectureDesignVisual() {
  return (
    <div className="pv-shell" role="img" aria-label="Current-state versus target-state governed workflow comparison">
      <div className="pv-bar">
        <span className="pv-tag"><Compass size={13} aria-hidden="true" /> Current-State vs. Target-State</span>
        <span className="pv-sub-tag">Discovery to governed implementation blueprint</span>
      </div>
      <div className="pv-split-bar">
        <div>
          <span className="pv-num">Current state</span>
          <strong>Fragmented process &amp; manual handoffs</strong>
          <span>Undocumented exceptions, siloed systems &amp; unclear decision boundaries</span>
        </div>
        <div className="is-highlight">
          <span className="pv-num">Target blueprint</span>
          <strong>Governed architecture &amp; clear ownership</strong>
          <span>Agents + deterministic rules + integrations + authorized review gates</span>
        </div>
      </div>
    </div>
  )
}

/* 2. /consulting/multi-agent-system-design */
export function MultiAgentDesignVisual() {
  const steps = [
    'Coordinator',
    'Retrieval & validation',
    'Specialist assessment',
    'Evidence reconciliation',
    'Authorized review / action',
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Multi-agent master, specialist, reconciliation and human handoff diagram">
      <div className="pv-bar">
        <span className="pv-tag"><GitBranch size={13} aria-hidden="true" /> Logical System Architecture</span>
        <span className="pv-sub-tag">Explicit responsibilities, outputs &amp; permitted tools</span>
      </div>
      <div className="pv-grid-5">
        {steps.map((s, i) => (
          <div className={`pv-step-pill${i === 0 || i === 4 ? ' is-solid' : ''}`} key={s}>
            <span className="pv-num">0{i + 1}</span>
            <strong>{s}</strong>
          </div>
        ))}
      </div>
      <div className="pv-foundation">
        <UserCheck size={14} aria-hidden="true" />
        <span>Deterministic rules &amp; human decision-makers remain explicit system components</span>
      </div>
    </div>
  )
}

/* 3. /consulting/enterprise-integration */
export function EnterpriseIntegrationVisual() {
  const steps = ['Verify interface & auth', 'Read-only test calls', 'Failure handling', 'Scoped approved writes', 'Verify & handoff']
  return (
    <div className="pv-shell" role="img" aria-label="Source-to-target enterprise integration progression">
      <div className="pv-bar">
        <span className="pv-tag"><Plug size={13} aria-hidden="true" /> Source-to-Target Integration Path</span>
        <span className="pv-sub-tag">Systems of record remain authoritative</span>
      </div>
      <div className="pv-grid-5">
        {steps.map((s, i) => (
          <div className={`pv-step-pill${i === 3 ? ' is-solid' : ''}`} key={s}>
            <span className="pv-num">0{i + 1}</span>
            <strong>{s}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 4. /consulting/poc-to-production */
export function PocToProdVisual() {
  const gates = [
    { num: 'Gate 01', title: 'POC', desc: 'Business value against representative scenarios' },
    { num: 'Gate 02', title: 'POT', desc: 'Permissions, model behavior & deployment fit' },
    { num: 'Gate 03', title: 'Readiness', desc: 'Security, exceptions, evidence & recovery' },
    { num: 'Gate 04', title: 'Rollout', desc: 'Bounded scope, metrics & expansion criteria' },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="POC, POT, production readiness and controlled rollout stage-gate diagram">
      <div className="pv-bar">
        <span className="pv-tag"><ShieldCheck size={13} aria-hidden="true" /> Stage-Gate Validation</span>
        <span className="pv-sub-tag">Evidence before consequential actions</span>
      </div>
      <div className="pv-grid-4">
        {gates.map((g, i) => (
          <div className={`pv-node-card${i === 2 ? ' is-solid' : ''}`} key={g.title}>
            <span className="pv-num">{g.num}</span>
            <strong>{g.title}</strong>
            <span>{g.desc}</span>
            {i < gates.length - 1 && <i className="pv-arrow-h" aria-hidden="true">→</i>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* 5. /consulting/deployment-and-rollout */
export function DeploymentRolloutVisual() {
  const steps = ['Representative env', 'Approval-gated scope', 'Owner metric review', 'Controlled expansion', 'Ongoing operations']
  return (
    <div className="pv-shell" role="img" aria-label="Staged deployment and rollout progression">
      <div className="pv-bar">
        <span className="pv-tag">Staged Rollout &amp; Handover</span>
        <span className="pv-sub-tag">Environment fit · Runbooks · Pause / rollback plans</span>
      </div>
      <div className="pv-grid-5">
        {steps.map((s, i) => (
          <div className={`pv-step-pill${i === 4 ? ' is-solid' : ''}`} key={s}>
            <span className="pv-num">0{i + 1}</span>
            <strong>{s}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 6. /consulting/strategic-product-development */
export function StrategicProductVisual() {
  const steps = ['Product vision', 'Platform alignment', 'Feasibility check', 'Architecture & UX', 'Validate assumptions', 'Milestone delivery']
  return (
    <div className="pv-shell" role="img" aria-label="Strategic product development conceptual journey from vision to milestone delivery">
      <div className="pv-bar">
        <span className="pv-tag">Conceptual Product Journey</span>
        <span className="pv-sub-tag">Selective, strategic collaborations</span>
      </div>
      <div className="pv-gates">
        {steps.map((s, i) => (
          <span className={`pv-gate${i === 5 ? ' is-solid' : ''}`} key={s}><em>0{i + 1}</em> {s}</span>
        ))}
      </div>
    </div>
  )
}

/* 7. /consulting/engagement-models */
export function EngagementModelsVisual() {
  const rows = [
    { dim: 'Implementation ownership', adv: 'Your team', co: 'Shared scope', del: 'Nuroen-led' },
    { dim: 'Architecture & governance', adv: 'Guidance & review', co: 'Co-designed', del: 'Designed to spec' },
    { dim: 'Engineering collaboration', adv: 'Advisory checkpoints', co: 'Side-by-side build', del: 'Stakeholder syncs' },
    { dim: 'Handover & operations', adv: 'Internal from day one', co: 'Planned handover', del: 'Per engagement scope' },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Comparison matrix for Advisory, Co-build, and Delivered engagement models">
      <div className="pv-bar">
        <span className="pv-tag">Engagement Model Comparison</span>
        <span className="pv-sub-tag">Ownership &amp; collaboration (commercial terms agreed separately)</span>
      </div>
      <div className="pv-matrix-wrap">
        <table className="pv-matrix">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Advisory</th>
              <th>Co-build</th>
              <th>Delivered</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.dim}>
                <td>{r.dim}</td>
                <td>{r.adv}</td>
                <td>{r.co}</td>
                <td>{r.del}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
