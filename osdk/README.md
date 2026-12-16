<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-legal-corpus — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-corpus-v1`
- **Display Name**: Legal Corpus Catalog
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `legalCorpusToRepositoryAnchor` -> `gov.RepositoryAnchor`, `legalCorpusToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `LegalSourceDocument` (PK: `entityId`) — A primary legal source document ingested into the corpus catalogue.
- `IngestionBatch` (PK: `entityId`) — A batch of documents ingested together into the legal corpus.
- `Jurisdiction` (PK: `entityId`) — A legal jurisdiction (country, state, or territory) covered by the corpus.
- `SourceClassification` (PK: `entityId`) — A classification rule applied to legal source documents.
- `CoverageSnapshot` (PK: `entityId`) — A point-in-time snapshot of corpus coverage across jurisdictions.
