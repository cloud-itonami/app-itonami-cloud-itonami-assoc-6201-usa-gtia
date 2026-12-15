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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6201-usa-gtia under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRuleStatement = defineObject({
  apiName: "IndustryRuleStatement",
  displayName: "Industry Rule Statement",
  pluralDisplayName: "Industry Rule Statements",
  description: "A single rule or policy statement published by GTIA, cataloged under ISIC 6201.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    statementText: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "An organization or entity holding membership in GTIA.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualDues: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific compliance obligation derived from one or more industry rule statements, assigned to a member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    dueDate: ts(),
    complianceStatus: str(),
    penaltyAmount: dbl(),
    isWaived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a state change or compliance event within the GTIA catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    actorId: str(),
    actionDescription: str(),
    checksumHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyCommittee = defineObject({
  apiName: "PolicyCommittee",
  displayName: "Policy Committee",
  pluralDisplayName: "Policy Committees",
  description: "A GTIA governance body responsible for reviewing and approving industry rule statements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    committeeName: str(),
    charterDate: ts(),
    memberCount: int(),
    quorumThreshold: int(),
    isChartered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicClassification = defineObject({
  apiName: "IsicClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC (International Standard Industrial Classification) code entry used to categorize industry rules and member activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    sectorDescription: str(),
    revisionYear: int(),
    coverageScore: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleStatementBelongsToClassification = defineLink({
  apiName: "ruleStatementBelongsToClassification",
  one: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsicClassification,
    metadata: {
      apiName: "ruleStatements",
      displayName: "ruleStatements",
      pluralDisplayName: "ruleStatements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationDerivedFromRule = defineLink({
  apiName: "obligationDerivedFromRule",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "derivedObligations",
      displayName: "derivedObligations",
      pluralDisplayName: "derivedObligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationAssignedToMember = defineLink({
  apiName: "obligationAssignedToMember",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationMember,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsRuleChange = defineLink({
  apiName: "auditEntryRecordsRuleChange",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "affectedRule",
      displayName: "affectedRule",
      pluralDisplayName: "affectedRule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommitteeOverseesRule = defineLink({
  apiName: "committeeOverseesRule",
  one: {
    object: objPolicyCommittee,
    metadata: {
      apiName: "oversightRule",
      displayName: "oversightRule",
      pluralDisplayName: "oversightRule",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "overseenRules",
      displayName: "overseenRules",
      pluralDisplayName: "overseenRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishRuleStatement = defineCreateObjectAction({
  objectType: objIndustryRuleStatement,
  apiName: "publish-rule-statement",
  displayName: "Publish Rule Statement",
  description: "Publishes a new industry rule statement into the GTIA catalog and creates an associated audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    statementText: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "assign-compliance-obligation",
  displayName: "Assign Compliance Obligation",
  description: "Links a compliance obligation to an association member based on a published rule statement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    dueDate: reqTs(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "verify-audit-entry",
  displayName: "Verify Audit Entry",
  description: "Marks an audit ledger entry as independently verified by a policy committee reviewer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    actionDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCharterPolicyCommittee = defineCreateObjectAction({
  objectType: objPolicyCommittee,
  apiName: "charter-policy-committee",
  displayName: "Charter Policy Committee",
  description: "Formally establishes a new policy committee with defined quorum and charter date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    committeeName: reqStr(),
    charterDate: reqTs(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionWaiveComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "waive-compliance-obligation",
  displayName: "Waive Compliance Obligation",
  description: "Applies a formal waiver to a compliance obligation, recording the decision in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    dueDate: reqTs(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
