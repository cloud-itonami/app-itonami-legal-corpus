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
  description: "Common governed interface for cloud-itonami/app-itonami-legal-corpus under ADR-2608130100 and ADR-0093.",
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

export const objLegalSourceDocument = defineObject({
  apiName: "LegalSourceDocument",
  displayName: "Legal Source Document",
  pluralDisplayName: "Legal Source Documents",
  description: "A primary legal source document ingested into the corpus, identified by a canonical URI and keyed via djb2 hash.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    canonicalUri: str(),
    docKey: str(),
    docDid: str(),
    docRkey: str(),
    sourceType: str(),
    docType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdiction = defineObject({
  apiName: "Jurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A legal jurisdiction tracked in the corpus, used to classify and group legal source documents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    legalSystemType: str(),
    documentCount: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSnapshot = defineObject({
  apiName: "CoverageSnapshot",
  displayName: "Coverage Snapshot",
  pluralDisplayName: "Coverage Snapshots",
  description: "A point-in-time coverage report produced by the coverage function, measuring corpus completeness per jurisdiction and source type.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    totalDocuments: int(),
    jurisdictionsCovered: int(),
    sourceTypesCovered: int(),
    coverageRatio: dbl(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestionBatch = defineObject({
  apiName: "IngestionBatch",
  displayName: "Ingestion Batch",
  pluralDisplayName: "Ingestion Batchs",
  description: "A batch of documents processed through the ingestDocument function, tracking batch-level status and metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchLabel: str(),
    startedAt: ts(),
    completedAt: ts(),
    documentCount: int(),
    successCount: int(),
    failureCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceClassification = defineObject({
  apiName: "SourceClassification",
  displayName: "Source Classification",
  pluralDisplayName: "Source Classifications",
  description: "A classification rule mapping source types and document types to retrieval and indexing behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceType: str(),
    docType: str(),
    retrievalStrategy: str(),
    indexWeight: dbl(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionHasDocuments = defineLink({
  apiName: "jurisdictionHasDocuments",
  one: {
    object: objJurisdiction,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalSourceDocument,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestionBatchContainsDocuments = defineLink({
  apiName: "ingestionBatchContainsDocuments",
  one: {
    object: objIngestionBatch,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalSourceDocument,
    metadata: {
      apiName: "ingestionBatch",
      displayName: "ingestionBatch",
      pluralDisplayName: "ingestionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageSnapshotCoversJurisdictions = defineLink({
  apiName: "coverageSnapshotCoversJurisdictions",
  one: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdiction,
    metadata: {
      apiName: "coverageSnapshot",
      displayName: "coverageSnapshot",
      pluralDisplayName: "coverageSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceClassificationAppliesToDocuments = defineLink({
  apiName: "sourceClassificationAppliesToDocuments",
  one: {
    object: objSourceClassification,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalSourceDocument,
    metadata: {
      apiName: "sourceClassification",
      displayName: "sourceClassification",
      pluralDisplayName: "sourceClassification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestDocument = defineCreateObjectAction({
  objectType: objLegalSourceDocument,
  apiName: "ingest-document",
  displayName: "Ingest Document",
  description: "Creates a new LegalSourceDocument record by normalizing the canonical URI, computing docKey/docDid/docRkey, and classifying the source type and doc type.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    canonicalUri: reqStr(),
    docKey: reqStr(),
    docDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateJurisdictionMetadata = defineCreateObjectAction({
  objectType: objJurisdiction,
  apiName: "update-jurisdiction-metadata",
  displayName: "Update Jurisdiction Metadata",
  description: "Updates jurisdiction name, legal system type, or document count for an existing jurisdiction record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    legalSystemType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageSnapshot = defineCreateObjectAction({
  objectType: objCoverageSnapshot,
  apiName: "generate-coverage-snapshot",
  displayName: "Generate Coverage Snapshot",
  description: "Produces a new coverage snapshot by aggregating document counts across jurisdictions and source types, computing the coverage ratio.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    totalDocuments: reqInt(),
    jurisdictionsCovered: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseIngestionBatch = defineCreateObjectAction({
  objectType: objIngestionBatch,
  apiName: "close-ingestion-batch",
  displayName: "Close Ingestion Batch",
  description: "Marks an ingestion batch as completed or failed, recording the completion timestamp and final success/failure counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchLabel: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleClassificationRule = defineCreateObjectAction({
  objectType: objSourceClassification,
  apiName: "toggle-classification-rule",
  displayName: "Toggle Classification Rule",
  description: "Enables or disables a source classification rule, affecting how documents of matching source type and doc type are indexed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceType: reqStr(),
    docType: reqStr(),
    retrievalStrategy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
