export const REPO_FULL_NAME = "cloud-itonami/app-itonami-legal-corpus" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-corpus-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legalcorpus" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLegalCorpus" as const;
export const ONTOLOGY_DISPLAY_NAME = "Primary Legal Source Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloguing primary legal sources across jurisdictions, managing document ingestion, coverage tracking, and canonical URI resolution within the Itonami legal corpus pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/legal-corpus-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalSourceDocument": "entityId",
  "Jurisdiction": "entityId",
  "CoverageSnapshot": "entityId",
  "IngestionBatch": "entityId",
  "SourceClassification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-document": {
    "objectType": "LegalSourceDocument",
    "primaryKey": "entityId"
  },
  "update-jurisdiction-metadata": {
    "objectType": "Jurisdiction",
    "primaryKey": "entityId"
  },
  "generate-coverage-snapshot": {
    "objectType": "CoverageSnapshot",
    "primaryKey": "entityId"
  },
  "close-ingestion-batch": {
    "objectType": "IngestionBatch",
    "primaryKey": "entityId"
  },
  "toggle-classification-rule": {
    "objectType": "SourceClassification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
