import {
  AgentOsVisual,
  BuilderStudioVisual,
  DeploySovereigntyVisual,
  IcarusVisual,
  IntegrationsVisual,
  OpsWorkbenchVisual,
  OrchestrationVisual,
  RuntimeGovernanceVisual,
  TrustSecurityVisual,
} from '@/components/visuals/PlatformVisuals'
import {
  BankingVisual,
  BpoVisual,
  CustomerServiceVisual,
  DocIntelVisual,
  GettingStartedVisual,
  HealthcareVisual,
  InsuranceVisual,
  ItOpsVisual,
  ManufacturingVisual,
  RiskComplianceVisual,
  SupplyChainVisual,
} from '@/components/visuals/SolutionsVisuals'
import {
  ArchitectureDesignVisual,
  DeploymentRolloutVisual,
  EngagementModelsVisual,
  EnterpriseIntegrationVisual,
  MultiAgentDesignVisual,
  PocToProdVisual,
  StrategicProductVisual,
} from '@/components/visuals/ConsultingVisuals'

export default function PageVisual({ url }: { url: string }) {
  switch (url) {
    // Platform (Icarus Voice uses existing VoiceVisual)
    case '/platform/agent-os':
      return <AgentOsVisual />
    case '/platform/ops-workbench':
      return <OpsWorkbenchVisual />
    case '/platform/icarus':
      return <IcarusVisual />
    case '/platform/builder-and-studio':
      return <BuilderStudioVisual />
    case '/platform/orchestration':
      return <OrchestrationVisual />
    case '/platform/runtime-governance':
      return <RuntimeGovernanceVisual />
    case '/platform/integrations':
      return <IntegrationsVisual />
    case '/platform/deploy-and-sovereignty':
      return <DeploySovereigntyVisual />
    case '/platform/trust-and-security':
      return <TrustSecurityVisual />

    // Solutions
    case '/solutions/banking-and-payments':
      return <BankingVisual />
    case '/solutions/insurance':
      return <InsuranceVisual />
    case '/solutions/healthcare':
      return <HealthcareVisual />
    case '/solutions/manufacturing':
      return <ManufacturingVisual />
    case '/solutions/it-and-infrastructure-operations':
      return <ItOpsVisual />
    case '/solutions/business-process-orchestration':
      return <BpoVisual />
    case '/solutions/document-and-knowledge-intelligence':
      return <DocIntelVisual />
    case '/solutions/customer-and-service-operations':
      return <CustomerServiceVisual />
    case '/solutions/risk-and-compliance-operations':
      return <RiskComplianceVisual />
    case '/solutions/supply-chain-and-procurement':
      return <SupplyChainVisual />
    case '/solutions/getting-started':
      return <GettingStartedVisual />

    // Consulting
    case '/consulting/solution-architecture-and-workflow-design':
      return <ArchitectureDesignVisual />
    case '/consulting/multi-agent-system-design':
      return <MultiAgentDesignVisual />
    case '/consulting/enterprise-integration':
      return <EnterpriseIntegrationVisual />
    case '/consulting/poc-to-production':
      return <PocToProdVisual />
    case '/consulting/deployment-and-rollout':
      return <DeploymentRolloutVisual />
    case '/consulting/strategic-product-development':
      return <StrategicProductVisual />
    case '/consulting/engagement-models':
      return <EngagementModelsVisual />

    default:
      return null
  }
}
