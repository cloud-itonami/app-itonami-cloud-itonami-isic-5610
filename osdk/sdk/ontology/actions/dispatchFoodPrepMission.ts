import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFoodPrepMission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryId: {
      displayName: 'DeliveryId';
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
    incidentId: {
      displayName: 'IncidentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isSafetyCritical: {
      displayName: 'IsSafetyCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    missionId: {
      displayName: 'MissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    missionType: {
      displayName: 'MissionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotActorId: {
      displayName: 'RobotActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
   * Dispatches a robotics-assisted food preparation mission to a designated robot actor.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isSafetyCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly missionId: ActionParam.PrimitiveType<'string'>;

    readonly missionType: ActionParam.PrimitiveType<'string'>;

    readonly robotActorId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a robotics-assisted food preparation mission to a designated robot actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFoodPrepMission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFoodPrepMission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches a robotics-assisted food preparation mission to a designated robot actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deliveryId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [incidentId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyCritical]
 * @param {ActionParam.PrimitiveType<"string">} missionId
 * @param {ActionParam.PrimitiveType<"string">} missionType
 * @param {ActionParam.PrimitiveType<"string">} robotActorId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFoodPrepMission extends ActionDefinition<dispatchFoodPrepMission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFoodPrepMission';
    description: 'Dispatches a robotics-assisted food preparation mission to a designated robot actor.';
    displayName: 'Dispatch Food Prep Mission';
    modifiedEntities: {
      FoodPrepMission: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFoodPrepMission.ParamsDefinition;
    rid: 'ri.action.dispatch-food-prep-mission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-food-prep-mission';

    signatures: dispatchFoodPrepMission.Signatures;
  };
  apiName: 'dispatchFoodPrepMission';
  type: 'action';
  unsanitizedApiName: 'dispatch-food-prep-mission';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFoodPrepMission: dispatchFoodPrepMission = {
  apiName: 'dispatchFoodPrepMission',
  type: 'action',
  unsanitizedApiName: 'dispatch-food-prep-mission',
  osdkMetadata: $osdkMetadata,
};
