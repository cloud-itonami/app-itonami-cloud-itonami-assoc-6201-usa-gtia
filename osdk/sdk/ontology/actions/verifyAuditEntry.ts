import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionDescription: {
      displayName: 'ActionDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checksumHash: {
      displayName: 'ChecksumHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Marks an audit ledger entry as independently verified by a policy committee reviewer.
   */
  export interface Params {
    readonly actionDescription: ActionParam.PrimitiveType<'string'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly checksumHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an audit ledger entry as independently verified by a policy committee reviewer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an audit ledger entry as independently verified by a policy committee reviewer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionDescription
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} [checksumHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAuditEntry extends ActionDefinition<verifyAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAuditEntry';
    description: 'Marks an audit ledger entry as independently verified by a policy committee reviewer.';
    displayName: 'Verify Audit Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAuditEntry.ParamsDefinition;
    rid: 'ri.action.verify-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-audit-entry';

    signatures: verifyAuditEntry.Signatures;
  };
  apiName: 'verifyAuditEntry';
  type: 'action';
  unsanitizedApiName: 'verify-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAuditEntry: verifyAuditEntry = {
  apiName: 'verifyAuditEntry',
  type: 'action',
  unsanitizedApiName: 'verify-audit-entry',
  osdkMetadata: $osdkMetadata,
};
