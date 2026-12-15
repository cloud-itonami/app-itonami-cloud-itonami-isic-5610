import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueHygieneCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationId: {
      displayName: 'CertificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationType: {
      displayName: 'CertificationType';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operatorId: {
      displayName: 'OperatorId';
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
   * Issues a new hygiene certification for a food service operation, setting compliance status and expiration.
   */
  export interface Params {
    readonly certificationId: ActionParam.PrimitiveType<'string'>;

    readonly certificationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a new hygiene certification for a food service operation, setting compliance status and expiration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueHygieneCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueHygieneCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a new hygiene certification for a food service operation, setting compliance status and expiration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationId
 * @param {ActionParam.PrimitiveType<"string">} certificationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueHygieneCertification extends ActionDefinition<issueHygieneCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueHygieneCertification';
    description: 'Issues a new hygiene certification for a food service operation, setting compliance status and expiration.';
    displayName: 'Issue Hygiene Certification';
    modifiedEntities: {
      HygieneCertification: {
        created: true;
        modified: false;
      };
    };
    parameters: issueHygieneCertification.ParamsDefinition;
    rid: 'ri.action.issue-hygiene-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-hygiene-certification';

    signatures: issueHygieneCertification.Signatures;
  };
  apiName: 'issueHygieneCertification';
  type: 'action';
  unsanitizedApiName: 'issue-hygiene-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueHygieneCertification: issueHygieneCertification = {
  apiName: 'issueHygieneCertification',
  type: 'action',
  unsanitizedApiName: 'issue-hygiene-certification',
  osdkMetadata: $osdkMetadata,
};
