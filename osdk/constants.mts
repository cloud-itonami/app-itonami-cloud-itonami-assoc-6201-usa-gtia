export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6201-usa-gtia" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-62-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gtiaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6201UsaGt" as const;
export const ONTOLOGY_DISPLAY_NAME = "GTIA Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Global Technology Industry Association (GTIA) industry rule and policy-statement catalog aligned to ISIC 6201 (computer programming activities), governing association-published compli" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gtia-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRuleStatement": "entityId",
  "AssociationMember": "entityId",
  "ComplianceObligation": "entityId",
  "AuditLedgerEntry": "entityId",
  "PolicyCommittee": "entityId",
  "IsicClassification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-rule-statement": {
    "objectType": "IndustryRuleStatement",
    "primaryKey": "entityId"
  },
  "assign-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "verify-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "charter-policy-committee": {
    "objectType": "PolicyCommittee",
    "primaryKey": "entityId"
  },
  "waive-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
