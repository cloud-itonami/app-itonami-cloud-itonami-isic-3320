import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3320 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInstallationProject = defineObject({
  apiName: "InstallationProject",
  displayName: "Installation Project",
  pluralDisplayName: "Installation Projects",
  description: "Top-level coordination record for an industrial machinery installation project scoped to ISIC Rev.5 3320.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    siteLocation: str(),
    machineryCategory: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallationProposal = defineObject({
  apiName: "InstallationProposal",
  displayName: "Installation Proposal",
  pluralDisplayName: "Installation Proposals",
  description: "LLM-generated proposal for rigging, alignment, or commissioning-test dispatch — proposal-only, never equipment-control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    proposedWindow: str(),
    hazardFlags: str(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallationGovernorRecord = defineObject({
  apiName: "InstallationGovernorRecord",
  displayName: "Installation Governor Record",
  pluralDisplayName: "Installation Governor Records",
  description: "Closed-op-allowlist governor record that hard-blocks unauthorized proposals and enforces site-verification and lift-plan-approval gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allowlistEntry: str(),
    siteVerificationPassed: bool(),
    liftPlanApproved: bool(),
    unresolvedConcerns: int(),
    notificationLeadTimeHours: int(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiggingHazardLog = defineObject({
  apiName: "RiggingHazardLog",
  displayName: "Rigging Hazard Log",
  pluralDisplayName: "Rigging Hazard Logs",
  description: "Audit ledger entry recording rigging hazard containment observations and containment actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardType: str(),
    severityLevel: int(),
    containmentAction: str(),
    resolved: bool(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommissioningNotification = defineObject({
  apiName: "CommissioningNotification",
  displayName: "Commissioning Notification",
  pluralDisplayName: "Commissioning Notifications",
  description: "Notification record for commissioning-test dispatch coordination — never signs off on energization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    notificationType: str(),
    leadTimeHours: int(),
    delivered: bool(),
    recipientRole: str(),
    sentAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallationPhase = defineObject({
  apiName: "InstallationPhase",
  displayName: "Installation Phase",
  pluralDisplayName: "Installation Phases",
  description: "Discrete phase within an installation project tracking progress through the coordination workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasProposal = defineLink({
  apiName: "projectHasProposal",
  one: {
    object: objInstallationProject,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationProposal,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalEvaluatedByGovernor = defineLink({
  apiName: "proposalEvaluatedByGovernor",
  one: {
    object: objInstallationProposal,
    metadata: {
      apiName: "governorRecords",
      displayName: "governorRecords",
      pluralDisplayName: "governorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationGovernorRecord,
    metadata: {
      apiName: "evaluatedProposal",
      displayName: "evaluatedProposal",
      pluralDisplayName: "evaluatedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasPhase = defineLink({
  apiName: "projectHasPhase",
  one: {
    object: objInstallationProject,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationPhase,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseHasHazardLog = defineLink({
  apiName: "phaseHasHazardLog",
  one: {
    object: objInstallationPhase,
    metadata: {
      apiName: "hazardLogs",
      displayName: "hazardLogs",
      pluralDisplayName: "hazardLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiggingHazardLog,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorTriggersNotification = defineLink({
  apiName: "governorTriggersNotification",
  one: {
    object: objInstallationGovernorRecord,
    metadata: {
      apiName: "notifications",
      displayName: "notifications",
      pluralDisplayName: "notifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommissioningNotification,
    metadata: {
      apiName: "triggeringGovernor",
      displayName: "triggeringGovernor",
      pluralDisplayName: "triggeringGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitInstallationProposal = defineCreateObjectAction({
  objectType: objInstallationProposal,
  apiName: "submit-installation-proposal",
  displayName: "Submit Installation Proposal",
  description: "Submit a new installation proposal for governor evaluation. Proposal-only; no equipment-control authority is exercised.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    proposedWindow: reqStr(),
    hazardFlags: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorDecision = defineCreateObjectAction({
  objectType: objInstallationGovernorRecord,
  apiName: "evaluate-governor-decision",
  displayName: "Evaluate Governor Decision",
  description: "Run the closed-op-allowlist evaluation against a proposal, checking site-verification, lift-plan-approval, and unresolved-concern gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    allowlistEntry: reqStr(),
    siteVerificationPassed: reqBool(),
    liftPlanApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRiggingHazard = defineCreateObjectAction({
  objectType: objRiggingHazardLog,
  apiName: "log-rigging-hazard",
  displayName: "Log Rigging Hazard",
  description: "Record a rigging hazard observation in the audit ledger with severity and containment action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardType: reqStr(),
    severityLevel: reqInt(),
    containmentAction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchCommissioningNotification = defineCreateObjectAction({
  objectType: objCommissioningNotification,
  apiName: "dispatch-commissioning-notification",
  displayName: "Dispatch Commissioning Notification",
  description: "Send a commissioning-test dispatch notification respecting the required lead time. Does not sign off on energization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    notificationType: reqStr(),
    leadTimeHours: reqInt(),
    delivered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceInstallationPhase = defineCreateObjectAction({
  objectType: objInstallationPhase,
  apiName: "advance-installation-phase",
  displayName: "Advance Installation Phase",
  description: "Transition an installation phase to the next status in the coordination workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
