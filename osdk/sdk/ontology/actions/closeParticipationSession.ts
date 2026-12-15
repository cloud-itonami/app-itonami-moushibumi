import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeParticipationSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentScope: {
      displayName: 'ConsentScope';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberDid: {
      displayName: 'MemberDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionChannel: {
      displayName: 'SessionChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * End an active ParticipationSession, revoking consent scope and preventing further draft or submission actions under this session.
   */
  export interface Params {
    readonly consentScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberDid: ActionParam.PrimitiveType<'string'>;

    readonly sessionChannel: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * End an active ParticipationSession, revoking consent scope and preventing further draft or submission actions under this session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeParticipationSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeParticipationSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * End an active ParticipationSession, revoking consent scope and preventing further draft or submission actions under this session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [consentScope]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} memberDid
 * @param {ActionParam.PrimitiveType<"string">} sessionChannel
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeParticipationSession extends ActionDefinition<closeParticipationSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeParticipationSession';
    description: 'End an active ParticipationSession, revoking consent scope and preventing further draft or submission actions under this session.';
    displayName: 'Close Participation Session';
    modifiedEntities: {
      ParticipationSession: {
        created: true;
        modified: false;
      };
    };
    parameters: closeParticipationSession.ParamsDefinition;
    rid: 'ri.action.close-participation-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-participation-session';

    signatures: closeParticipationSession.Signatures;
  };
  apiName: 'closeParticipationSession';
  type: 'action';
  unsanitizedApiName: 'close-participation-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeParticipationSession: closeParticipationSession = {
  apiName: 'closeParticipationSession',
  type: 'action',
  unsanitizedApiName: 'close-participation-session',
  osdkMetadata: $osdkMetadata,
};
