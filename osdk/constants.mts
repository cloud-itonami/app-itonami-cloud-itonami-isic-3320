export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3320" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-332-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.industrialmachineryinstallationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3320" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 3320 Installation Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for industrial machinery installation project operations, governing proposal dispatch, governor approval, rigging hazard containment, and commissioning notification lead-tim" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/industrial-machinery-installation-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstallationProject": "entityId",
  "InstallationProposal": "entityId",
  "InstallationGovernorRecord": "entityId",
  "RiggingHazardLog": "entityId",
  "CommissioningNotification": "entityId",
  "InstallationPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-installation-proposal": {
    "objectType": "InstallationProposal",
    "primaryKey": "entityId"
  },
  "evaluate-governor-decision": {
    "objectType": "InstallationGovernorRecord",
    "primaryKey": "entityId"
  },
  "log-rigging-hazard": {
    "objectType": "RiggingHazardLog",
    "primaryKey": "entityId"
  },
  "dispatch-commissioning-notification": {
    "objectType": "CommissioningNotification",
    "primaryKey": "entityId"
  },
  "advance-installation-phase": {
    "objectType": "InstallationPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
