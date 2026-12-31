import GovernanceLevels from '@/components/GovernanceLevels'
import OrchestrationArchitecture from '@/components/OrchestrationArchitecture'
import {
  ArrowRight,
  Cpu,
  Database,
  FileCheck2,
  FileText,
  Gauge,
  GitBranch,
  Layers,
  Lock,
  Plug,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  User,
  UserCheck,
  Workflow,
  Wrench,
} from 'lucide-react'

/* 1. /platform/agent-os — Build → Orchestrate → Govern → Operate */
export function AgentOsVisual() {
  const stages = [
    { num: '01', label: 'Build', sub: 'Role, instructions, knowledge & tools', icon: Sparkles },
    { num: '02', label: 'Orchestrate', sub: 'Agents, rules & human reviewers', icon: GitBranch },
    { num: '03', label: 'Govern', sub: 'Scope, policy, approval & budgets', icon: ShieldCheck },
    { num: '04', label: 'Operate', sub: 'Runs, failures & execution evidence', icon: FileCheck2 },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Nuroen Agent OS lifecycle: Build, Orchestrate, Govern, Operate">
      <div className="pv-bar">
        <span className="pv-tag">Agent OS Lifecycle</span>
        <span className="pv-sub-tag">Individual agents → Controlled enterprise workflows</span>
      </div>
      <div className="pv-grid-4">
        {stages.map((s, i) => {
          const Icon = s.icon
          return (
            <div className="pv-node-card" key={s.label}>
              <div className="pv-node-head">
                <span className="pv-icon-box"><Icon size={16} strokeWidth={1.8} /></span>
                <span className="pv-num">{s.num}</span>
              </div>
              <strong>{s.label}</strong>
              <span>{s.sub}</span>
              {i < stages.length - 1 && <i className="pv-arrow-h" aria-hidden="true">→</i>}
            </div>
          )
        })}
      </div>
      <div className="pv-foundation">
        <span>Enterprise systems</span>
        <span>·</span>
        <span>Deterministic rules</span>
        <span>·</span>
        <span>Approved knowledge</span>
        <span>·</span>
        <span>Authorized reviewers</span>
      </div>
    </div>
  )
}

/* 2. /platform/ops-workbench — Signal → Evidence → Investigation → Action */
export function OpsWorkbenchVisual() {
  const steps = [
    { num: '01', title: 'Signal', desc: 'Alerts, incidents & exceptions' },
    { num: '02', title: 'Evidence', desc: 'Records, runbooks & changes' },
    { num: '03', title: 'Investigation', desc: 'Hypotheses & owner routing' },
    { num: '04', title: 'Action', desc: 'Approved update & verify' },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Ops Workbench flow from Signal to Evidence, Investigation, and Action">
      <div className="pv-bar">
        <span className="pv-tag">Operational Workspace</span>
        <span className="pv-sub-tag">Connected investigation & controlled action</span>
      </div>
      <div className="pv-grid-4">
        {steps.map((s, i) => (
          <div className="pv-node-card" key={s.title}>
            <span className="pv-num">{s.num}</span>
            <strong>{s.title}</strong>
            <span>{s.desc}</span>
            {i < steps.length - 1 && <i className="pv-arrow-h" aria-hidden="true">→</i>}
          </div>
        ))}
      </div>
      <div className="pv-foundation">
        <Wrench size={14} aria-hidden="true" />
        <span>Systems of record retained: Monitoring · ITSM · Collaboration tools · Human reviewers</span>
      </div>
    </div>
  )
}

/* 3. /platform/icarus — Native model foundation → Adaptation → Selection → Agent OS Controls */
export function IcarusVisual() {
  const layers = [
    {
      num: '04',
      title: 'Agent OS Runtime Controls',
      desc: 'Validates schemas, governs tool actions, approvals and execution boundaries independently.',
      icon: ShieldCheck,
    },
    {
      num: '03',
      title: 'Task-Aware Model Selection',
      desc: 'Routes by capability, data residency, policy and budget across native or approved models.',
      icon: GitBranch,
    },
    {
      num: '02',
      title: 'Enterprise Adaptation',
      desc: 'Curated domain instruction data and validated synthetic scenarios with schema checks.',
      icon: Layers,
    },
    {
      num: '01',
      title: 'Native Model Foundation',
      desc: 'Designed around a Qwen3 32B-class open-weight foundation on controlled infrastructure.',
      icon: Cpu,
    },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="ICARUS layered architecture from foundation model to Agent OS runtime controls">
      <div className="pv-bar">
        <span className="pv-tag">ICARUS Architecture</span>
        <span className="pv-sub-tag">Intent → Schema-bound execution</span>
      </div>
      <div className="pv-stack">
        {layers.map((l) => {
          const Icon = l.icon
          return (
            <div className="pv-layer" key={l.num}>
              <span className="pv-icon-box"><Icon size={16} strokeWidth={1.8} /></span>
              <div className="pv-layer-body">
                <strong>{l.title}</strong>
                <span>{l.desc}</span>
              </div>
              <span className="pv-num">{l.num}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* 4. /platform/builder-and-studio — Outcome → Design → Connect → Controls → Test */
export function BuilderStudioVisual() {
  const steps = [
    'Define outcome',
    'Agent & workflow design',
    'Verified knowledge & tools',
    'Establish controls',
    'Test & prepare rollout',
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Builder and Studio lifecycle from outcome to tested workflow">
      <div className="pv-bar">
        <span className="pv-tag">Development Lifecycle</span>
        <span className="pv-sub-tag">Business & technical collaboration</span>
      </div>
      <div className="pv-grid-5">
        {steps.map((step, i) => (
          <div className="pv-step-pill" key={step}>
            <span className="pv-num">0{i + 1}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </div>
      <div className="pv-split-bar">
        <div><strong>Business teams</strong><span>Process requirements & acceptance criteria</span></div>
        <div><strong>Technical teams</strong><span>Integrations, evaluation & deployment readiness</span></div>
      </div>
    </div>
  )
}

/* 5. /platform/orchestration — Refined enterprise orchestration architecture */
export function OrchestrationVisual() {
  return <OrchestrationArchitecture />
}

/* 6. /platform/runtime-governance — 4 layers + 6 runtime checkpoints */
export function RuntimeGovernanceVisual() {
  const gates = [
    { label: 'Scope / grounding', icon: Target },
    { label: 'Confidence', icon: Gauge },
    { label: 'Policy', icon: ShieldCheck },
    { label: 'Human approval', icon: User },
    { label: 'Budget', icon: Database },
    { label: 'Audit', icon: FileText },
  ]
  return (
    <div className="rcp-wrap" role="region" aria-label="Four-layer governance stack and six runtime control checkpoints">
      <GovernanceLevels />

      <div className="rcp-strip">
        <h3 className="rcp-title">Runtime control path</h3>
        <div className="rcp-flow">
          {gates.map((g, i) => {
            const Icon = g.icon
            return (
              <div className="rcp-step" key={g.label}>
                <div className="rcp-tile">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  <span>{g.label}</span>
                </div>
                {i < gates.length - 1 && (
                  <ArrowRight className="rcp-arrow" size={16} strokeWidth={1.6} aria-hidden="true" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* 7. /platform/integrations — 4 system domains through explicit permission gate */
export function IntegrationsVisual() {
  const domains = [
    { label: 'Business Applications', desc: 'CRM, service, finance', icon: Layers },
    { label: 'Knowledge & Documents', desc: 'Policies, procedures, records', icon: FileCheck2 },
    { label: 'Data Platforms', desc: 'Databases & analytics', icon: Database },
    { label: 'Operational Systems', desc: 'Monitoring & ticketing', icon: Server },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Enterprise integrations connected through explicit permissions and approvals">
      <div className="pv-bar">
        <span className="pv-tag">Permissioned Integration Map</span>
        <span className="pv-sub-tag">Verified interfaces · Scoped access</span>
      </div>
      <div className="pv-int-grid">
        <div className="pv-int-col">
          {domains.map(d => {
            const Icon = d.icon
            return (
              <div className="pv-mini" key={d.label}>
                <Icon size={15} strokeWidth={1.8} />
                <div><strong>{d.label}</strong><span>{d.desc}</span></div>
              </div>
            )
          })}
        </div>
        <div className="pv-int-gate">
          <Plug size={18} strokeWidth={1.8} />
          <strong>Control Boundary</strong>
          <span>Execution identity</span>
          <span>Read / write scopes</span>
          <span>Credential vault</span>
          <span>Required approvals</span>
        </div>
        <div className="pv-int-target">
          <Workflow size={18} strokeWidth={1.8} />
          <strong>Agent Workflows</strong>
          <span>Authorized actions &amp; verified record updates</span>
        </div>
      </div>
    </div>
  )
}

/* 8. /platform/deploy-and-sovereignty — 4 deployment boundary comparisons */
export function DeploySovereigntyVisual() {
  const tiers = [
    { name: 'Managed SaaS', boundary: 'Hosted operations', detail: 'Managed environment for teams preferring hosted platform ops.' },
    { name: 'Dedicated', boundary: 'Isolated infra', detail: 'Isolated environment and configuration for enterprise workloads.' },
    { name: 'Self-hosted', boundary: 'Enterprise infra', detail: 'Runs inside enterprise-controlled cloud or data centre.' },
    { name: 'Restricted', boundary: 'Air-gapped eval', detail: 'Local models, disconnected dependencies & upgrade design.' },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Comparison of Managed SaaS, Dedicated, Self-hosted, and Restricted deployment boundaries">
      <div className="pv-bar">
        <span className="pv-tag">Deployment Boundaries</span>
        <span className="pv-sub-tag">Models · Data · Logs · Egress</span>
      </div>
      <div className="pv-grid-4">
        {tiers.map((t, i) => (
          <div className={`pv-node-card pv-boundary pv-b-${i}`} key={t.name}>
            <span className="pv-num">{t.boundary}</span>
            <strong>{t.name}</strong>
            <span>{t.detail}</span>
            <div className="pv-rings" aria-hidden="true">
              {Array.from({ length: i + 1 }).map((_, k) => <i key={k} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 9. /platform/trust-and-security — 4 connected security boundaries */
export function TrustSecurityVisual() {
  const boundaries = [
    { label: 'Identity & Access', desc: 'Users, agent identities & service scopes', icon: UserCheck },
    { label: 'Data Protection', desc: 'Retrieval scope, endpoints & egress', icon: Lock },
    { label: 'Action Control', desc: 'Recommend vs. execute with approvals', icon: ShieldCheck },
    { label: 'Execution Evidence', desc: 'Runs, decisions & reviewable records', icon: FileCheck2 },
  ]
  return (
    <div className="pv-shell" role="img" aria-label="Four connected security boundaries across the execution lifecycle">
      <div className="pv-bar">
        <span className="pv-tag">Security Lifecycle Boundaries</span>
        <span className="pv-sub-tag">Untrusted inputs treated as data, never instructions</span>
      </div>
      <div className="pv-grid-4">
        {boundaries.map((b, i) => {
          const Icon = b.icon
          return (
            <div className="pv-node-card" key={b.label}>
              <div className="pv-node-head">
                <span className="pv-icon-box"><Icon size={16} strokeWidth={1.8} /></span>
                <span className="pv-num">0{i + 1}</span>
              </div>
              <strong>{b.label}</strong>
              <span>{b.desc}</span>
            </div>
          )
        })}
      </div>
      <div className="pv-foundation">
        <Lock size={14} aria-hidden="true" />
        <span>Isolated against: Prompt injection · Missing permissions · Stale evidence · Unsafe tool requests</span>
      </div>
    </div>
  )
}
