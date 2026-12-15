import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace waiveComplianceObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    dueDate: {
      displayName: 'DueDate';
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
    isWaived: {
      displayName: 'IsWaived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationCode: {
      displayName: 'ObligationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    penaltyAmount: {
      displayName: 'PenaltyAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Applies a formal waiver to a compliance obligation, recording the decision in the audit ledger.
   */
  export interface Params {
    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWaived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationCode: ActionParam.PrimitiveType<'string'>;

    readonly penaltyAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies a formal waiver to a compliance obligation, recording the decision in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: waiveComplianceObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<waiveComplianceObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a formal waiver to a compliance obligation, recording the decision in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWaived]
 * @param {ActionParam.PrimitiveType<"string">} obligationCode
 * @param {ActionParam.PrimitiveType<"double">} [penaltyAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface waiveComplianceObligation extends ActionDefinition<waiveComplianceObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'waiveComplianceObligation';
    description: 'Applies a formal waiver to a compliance obligation, recording the decision in the audit ledger.';
    displayName: 'Waive Compliance Obligation';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: waiveComplianceObligation.ParamsDefinition;
    rid: 'ri.action.waive-compliance-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'waive-compliance-obligation';

    signatures: waiveComplianceObligation.Signatures;
  };
  apiName: 'waiveComplianceObligation';
  type: 'action';
  unsanitizedApiName: 'waive-compliance-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const waiveComplianceObligation: waiveComplianceObligation = {
  apiName: 'waiveComplianceObligation',
  type: 'action',
  unsanitizedApiName: 'waive-compliance-obligation',
  osdkMetadata: $osdkMetadata,
};
