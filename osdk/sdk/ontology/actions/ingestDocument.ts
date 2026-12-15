import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalUri: {
      displayName: 'CanonicalUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    docDid: {
      displayName: 'DocDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    docKey: {
      displayName: 'DocKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    docRkey: {
      displayName: 'DocRkey';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    docType: {
      displayName: 'DocType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceType: {
      displayName: 'SourceType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new LegalSourceDocument record by normalizing the canonical URI, computing docKey/docDid/docRkey, and classifying the source type and doc type.
   */
  export interface Params {
    readonly canonicalUri: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly docDid: ActionParam.PrimitiveType<'string'>;

    readonly docKey: ActionParam.PrimitiveType<'string'>;

    readonly docRkey?: ActionParam.PrimitiveType<'string'> | null;

    readonly docType?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new LegalSourceDocument record by normalizing the canonical URI, computing docKey/docDid/docRkey, and classifying the source type and doc type.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new LegalSourceDocument record by normalizing the canonical URI, computing docKey/docDid/docRkey, and classifying the source type and doc type.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} canonicalUri
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} docDid
 * @param {ActionParam.PrimitiveType<"string">} docKey
 * @param {ActionParam.PrimitiveType<"string">} [docRkey]
 * @param {ActionParam.PrimitiveType<"string">} [docType]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [sourceType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestDocument extends ActionDefinition<ingestDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestDocument';
    description: 'Creates a new LegalSourceDocument record by normalizing the canonical URI, computing docKey/docDid/docRkey, and classifying the source type and doc type.';
    displayName: 'Ingest Document';
    modifiedEntities: {
      LegalSourceDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestDocument.ParamsDefinition;
    rid: 'ri.action.ingest-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-document';

    signatures: ingestDocument.Signatures;
  };
  apiName: 'ingestDocument';
  type: 'action';
  unsanitizedApiName: 'ingest-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestDocument: ingestDocument = {
  apiName: 'ingestDocument',
  type: 'action',
  unsanitizedApiName: 'ingest-document',
  osdkMetadata: $osdkMetadata,
};
