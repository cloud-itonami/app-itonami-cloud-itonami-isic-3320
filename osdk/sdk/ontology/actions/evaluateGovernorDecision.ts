import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowlistEntry: {
      displayName: 'AllowlistEntry';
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
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    liftPlanApproved: {
      displayName: 'LiftPlanApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    notificationLeadTimeHours: {
      displayName: 'NotificationLeadTimeHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    siteVerificationPassed: {
      displayName: 'SiteVerificationPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    unresolvedConcerns: {
      displayName: 'UnresolvedConcerns';
      multiplicity: false;
      nullable: true;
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
   * Run the closed-op-allowlist evaluation against a proposal, checking site-verification, lift-plan-approval, and unresolved-concern gates.
   */
  export interface Params {
    readonly allowlistEntry: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly liftPlanApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly notificationLeadTimeHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly siteVerificationPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly unresolvedConcerns?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the closed-op-allowlist evaluation against a proposal, checking site-verification, lift-plan-approval, and unresolved-concern gates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the closed-op-allowlist evaluation against a proposal, checking site-verification, lift-plan-approval, and unresolved-concern gates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowlistEntry
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} liftPlanApproved
 * @param {ActionParam.PrimitiveType<"integer">} [notificationLeadTimeHours]
 * @param {ActionParam.PrimitiveType<"boolean">} siteVerificationPassed
 * @param {ActionParam.PrimitiveType<"integer">} [unresolvedConcerns]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGovernorDecision extends ActionDefinition<evaluateGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorDecision';
    description: 'Run the closed-op-allowlist evaluation against a proposal, checking site-verification, lift-plan-approval, and unresolved-concern gates.';
    displayName: 'Evaluate Governor Decision';
    modifiedEntities: {
      InstallationGovernorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorDecision.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-decision';

    signatures: evaluateGovernorDecision.Signatures;
  };
  apiName: 'evaluateGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorDecision: evaluateGovernorDecision = {
  apiName: 'evaluateGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-decision',
  osdkMetadata: $osdkMetadata,
};
