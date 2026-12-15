import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceStatusTrack {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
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
    lastTransitionAt: {
      displayName: 'LastTransitionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    linkedSubmissionId: {
      displayName: 'LinkedSubmissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    previousState: {
      displayName: 'PreviousState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trackId: {
      displayName: 'TrackId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transitionCount: {
      displayName: 'TransitionCount';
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
   * Record a state-machine transition on a StatusTrack, enforcing valid transition paths and incrementing the transition counter.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastTransitionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly linkedSubmissionId: ActionParam.PrimitiveType<'string'>;

    readonly previousState?: ActionParam.PrimitiveType<'string'> | null;

    readonly trackId: ActionParam.PrimitiveType<'string'>;

    readonly transitionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a state-machine transition on a StatusTrack, enforcing valid transition paths and incrementing the transition counter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceStatusTrack.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceStatusTrack.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a state-machine transition on a StatusTrack, enforcing valid transition paths and incrementing the transition counter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentState
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTransitionAt]
 * @param {ActionParam.PrimitiveType<"string">} linkedSubmissionId
 * @param {ActionParam.PrimitiveType<"string">} [previousState]
 * @param {ActionParam.PrimitiveType<"string">} trackId
 * @param {ActionParam.PrimitiveType<"integer">} [transitionCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceStatusTrack extends ActionDefinition<advanceStatusTrack.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceStatusTrack';
    description: 'Record a state-machine transition on a StatusTrack, enforcing valid transition paths and incrementing the transition counter.';
    displayName: 'Advance Status Track';
    modifiedEntities: {
      StatusTrack: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceStatusTrack.ParamsDefinition;
    rid: 'ri.action.advance-status-track';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-status-track';

    signatures: advanceStatusTrack.Signatures;
  };
  apiName: 'advanceStatusTrack';
  type: 'action';
  unsanitizedApiName: 'advance-status-track';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceStatusTrack: advanceStatusTrack = {
  apiName: 'advanceStatusTrack',
  type: 'action',
  unsanitizedApiName: 'advance-status-track',
  osdkMetadata: $osdkMetadata,
};
