import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCommissioningNotification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    delivered: {
      displayName: 'Delivered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    leadTimeHours: {
      displayName: 'LeadTimeHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    notificationType: {
      displayName: 'NotificationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientRole: {
      displayName: 'RecipientRole';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Send a commissioning-test dispatch notification respecting the required lead time. Does not sign off on energization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delivered: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leadTimeHours: ActionParam.PrimitiveType<'integer'>;

    readonly notificationType: ActionParam.PrimitiveType<'string'>;

    readonly recipientRole?: ActionParam.PrimitiveType<'string'> | null;

    readonly sentAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Send a commissioning-test dispatch notification respecting the required lead time. Does not sign off on energization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCommissioningNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCommissioningNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Send a commissioning-test dispatch notification respecting the required lead time. Does not sign off on energization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} delivered
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} leadTimeHours
 * @param {ActionParam.PrimitiveType<"string">} notificationType
 * @param {ActionParam.PrimitiveType<"string">} [recipientRole]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCommissioningNotification extends ActionDefinition<dispatchCommissioningNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCommissioningNotification';
    description: 'Send a commissioning-test dispatch notification respecting the required lead time. Does not sign off on energization.';
    displayName: 'Dispatch Commissioning Notification';
    modifiedEntities: {
      CommissioningNotification: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCommissioningNotification.ParamsDefinition;
    rid: 'ri.action.dispatch-commissioning-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-commissioning-notification';

    signatures: dispatchCommissioningNotification.Signatures;
  };
  apiName: 'dispatchCommissioningNotification';
  type: 'action';
  unsanitizedApiName: 'dispatch-commissioning-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCommissioningNotification: dispatchCommissioningNotification = {
  apiName: 'dispatchCommissioningNotification',
  type: 'action',
  unsanitizedApiName: 'dispatch-commissioning-notification',
  osdkMetadata: $osdkMetadata,
};
