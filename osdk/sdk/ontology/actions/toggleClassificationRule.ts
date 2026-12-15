import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace toggleClassificationRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    docType: {
      displayName: 'DocType';
      multiplicity: false;
      nullable: false;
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
    indexWeight: {
      displayName: 'IndexWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    retrievalStrategy: {
      displayName: 'RetrievalStrategy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceType: {
      displayName: 'SourceType';
      multiplicity: false;
      nullable: false;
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
   * Enables or disables a source classification rule, affecting how documents of matching source type and doc type are indexed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly docType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indexWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly retrievalStrategy: ActionParam.PrimitiveType<'string'>;

    readonly sourceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables or disables a source classification rule, affecting how documents of matching source type and doc type are indexed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: toggleClassificationRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<toggleClassificationRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables or disables a source classification rule, affecting how documents of matching source type and doc type are indexed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} docType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [indexWeight]
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"string">} retrievalStrategy
 * @param {ActionParam.PrimitiveType<"string">} sourceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface toggleClassificationRule extends ActionDefinition<toggleClassificationRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleClassificationRule';
    description: 'Enables or disables a source classification rule, affecting how documents of matching source type and doc type are indexed.';
    displayName: 'Toggle Classification Rule';
    modifiedEntities: {
      SourceClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: toggleClassificationRule.ParamsDefinition;
    rid: 'ri.action.toggle-classification-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-classification-rule';

    signatures: toggleClassificationRule.Signatures;
  };
  apiName: 'toggleClassificationRule';
  type: 'action';
  unsanitizedApiName: 'toggle-classification-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const toggleClassificationRule: toggleClassificationRule = {
  apiName: 'toggleClassificationRule',
  type: 'action',
  unsanitizedApiName: 'toggle-classification-rule',
  osdkMetadata: $osdkMetadata,
};
