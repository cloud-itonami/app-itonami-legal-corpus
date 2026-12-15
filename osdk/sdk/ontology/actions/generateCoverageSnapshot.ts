import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCoverageSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageRatio: {
      displayName: 'CoverageRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionsCovered: {
      displayName: 'JurisdictionsCovered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceTypesCovered: {
      displayName: 'SourceTypesCovered';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalDocuments: {
      displayName: 'TotalDocuments';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Produces a new coverage snapshot by aggregating document counts across jurisdictions and source types, computing the coverage ratio.
   */
  export interface Params {
    readonly coverageRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionsCovered: ActionParam.PrimitiveType<'integer'>;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceTypesCovered?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalDocuments: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a new coverage snapshot by aggregating document counts across jurisdictions and source types, computing the coverage ratio.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCoverageSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCoverageSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a new coverage snapshot by aggregating document counts across jurisdictions and source types, computing the coverage ratio.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [coverageRatio]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"integer">} jurisdictionsCovered
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [sourceTypesCovered]
 * @param {ActionParam.PrimitiveType<"integer">} totalDocuments
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateCoverageSnapshot extends ActionDefinition<generateCoverageSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCoverageSnapshot';
    description: 'Produces a new coverage snapshot by aggregating document counts across jurisdictions and source types, computing the coverage ratio.';
    displayName: 'Generate Coverage Snapshot';
    modifiedEntities: {
      CoverageSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCoverageSnapshot.ParamsDefinition;
    rid: 'ri.action.generate-coverage-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-coverage-snapshot';

    signatures: generateCoverageSnapshot.Signatures;
  };
  apiName: 'generateCoverageSnapshot';
  type: 'action';
  unsanitizedApiName: 'generate-coverage-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCoverageSnapshot: generateCoverageSnapshot = {
  apiName: 'generateCoverageSnapshot',
  type: 'action',
  unsanitizedApiName: 'generate-coverage-snapshot',
  osdkMetadata: $osdkMetadata,
};
