import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InstallationProposal } from './InstallationProposal.js';
import type { CommissioningNotification } from './CommissioningNotification.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace InstallationGovernorRecord {
  export type PropertyKeys =
    | 'allowlistEntry'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastEvaluatedAt'
    | 'liftPlanApproved'
    | 'notificationLeadTimeHours'
    | 'siteVerificationPassed'
    | 'unresolvedConcerns'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatedProposal: $SingleLinkAccessor<InstallationProposal>;
    readonly notifications: CommissioningNotification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllowlistEntry'
     */
    readonly allowlistEntry: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastEvaluatedAt'
     */
    readonly lastEvaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LiftPlanApproved'
     */
    readonly liftPlanApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NotificationLeadTimeHours'
     */
    readonly notificationLeadTimeHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteVerificationPassed'
     */
    readonly siteVerificationPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnresolvedConcerns'
     */
    readonly unresolvedConcerns: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<InstallationGovernorRecord, InstallationGovernorRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstallationGovernorRecord.Props = keyof InstallationGovernorRecord.Props,
  > = $Osdk.Instance<InstallationGovernorRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstallationGovernorRecord.Props = keyof InstallationGovernorRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InstallationGovernorRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InstallationGovernorRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InstallationGovernorRecord.ObjectSet;
    props: InstallationGovernorRecord.Props;
    linksType: InstallationGovernorRecord.Links;
    strictProps: InstallationGovernorRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'InstallationGovernorRecord';
    description: 'Closed-op-allowlist governor record that hard-blocks unauthorized proposals and enforces site-verification and lift-plan-approval gates.';
    displayName: 'Installation Governor Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evaluatedProposal: $ObjectMetadata.Link<InstallationProposal, false>;
      notifications: $ObjectMetadata.Link<CommissioningNotification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllowlistEntry'
       */
      allowlistEntry: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastEvaluatedAt'
       */
      lastEvaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LiftPlanApproved'
       */
      liftPlanApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NotificationLeadTimeHours'
       */
      notificationLeadTimeHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteVerificationPassed'
       */
      siteVerificationPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnresolvedConcerns'
       */
      unresolvedConcerns: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.InstallationGovernorRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const InstallationGovernorRecord = {
  type: 'object',
  apiName: 'InstallationGovernorRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InstallationGovernorRecord',
  },
} satisfies InstallationGovernorRecord & { internalDoNotUseMetadata: { rid: string } } as InstallationGovernorRecord;
