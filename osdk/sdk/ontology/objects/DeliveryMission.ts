import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FoodPrepMission } from './FoodPrepMission.js';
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

export namespace DeliveryMission {
  export type PropertyKeys =
    | 'createdAt'
    | 'deliveredAt'
    | 'deliveryId'
    | 'deliveryZone'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'robotActorId'
    | 'temperatureControlled'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deliveries: FoodPrepMission.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveredAt'
     */
    readonly deliveredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryId'
     */
    readonly deliveryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DeliveryZone'
     */
    readonly deliveryZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'RobotActorId'
     */
    readonly robotActorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemperatureControlled'
     */
    readonly temperatureControlled: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DeliveryMission, DeliveryMission.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryMission.Props = keyof DeliveryMission.Props,
  > = $Osdk.Instance<DeliveryMission, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryMission.Props = keyof DeliveryMission.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeliveryMission extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeliveryMission';
  primaryKeyApiName: 'deliveryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeliveryMission.ObjectSet;
    props: DeliveryMission.Props;
    linksType: DeliveryMission.Links;
    strictProps: DeliveryMission.StrictProps;
    requiredProps: 'deliveryId';
    apiName: 'DeliveryMission';
    description: 'An in-restaurant or last-mile delivery mission executed by a robotics actor.';
    displayName: 'Delivery Mission';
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
      deliveries: $ObjectMetadata.Link<FoodPrepMission, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'deliveryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveredAt'
       */
      deliveredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryId'
       */
      deliveryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryZone'
       */
      deliveryZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RobotActorId'
       */
      robotActorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemperatureControlled'
       */
      temperatureControlled: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.DeliveryMission';
    status: 'ACTIVE';
    titleProperty: 'deliveryId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeliveryMission = {
  type: 'object',
  apiName: 'DeliveryMission',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'deliveryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeliveryMission',
  },
} satisfies DeliveryMission & { internalDoNotUseMetadata: { rid: string } } as DeliveryMission;
