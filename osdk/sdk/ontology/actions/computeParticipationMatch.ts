import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeParticipationMatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matchedAt: {
      displayName: 'MatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    matchId: {
      displayName: 'MatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matchScore: {
      displayName: 'MatchScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetId: {
      displayName: 'TargetId';
      multiplicity: false;
      nullable: false;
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
   * Evaluate eligibility and compatibility between a ParticipationSession and a ParticipationTarget, producing a match record with score and eligibility flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly matchId: ActionParam.PrimitiveType<'string'>;

    readonly matchScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly targetId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate eligibility and compatibility between a ParticipationSession and a ParticipationTarget, producing a match record with score and eligibility flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeParticipationMatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeParticipationMatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate eligibility and compatibility between a ParticipationSession and a ParticipationTarget, producing a match record with score and eligibility flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [matchedAt]
 * @param {ActionParam.PrimitiveType<"string">} matchId
 * @param {ActionParam.PrimitiveType<"double">} [matchScore]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} targetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeParticipationMatch extends ActionDefinition<computeParticipationMatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeParticipationMatch';
    description: 'Evaluate eligibility and compatibility between a ParticipationSession and a ParticipationTarget, producing a match record with score and eligibility flag.';
    displayName: 'Compute Participation Match';
    modifiedEntities: {
      ParticipationMatch: {
        created: true;
        modified: false;
      };
    };
    parameters: computeParticipationMatch.ParamsDefinition;
    rid: 'ri.action.compute-participation-match';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-participation-match';

    signatures: computeParticipationMatch.Signatures;
  };
  apiName: 'computeParticipationMatch';
  type: 'action';
  unsanitizedApiName: 'compute-participation-match';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeParticipationMatch: computeParticipationMatch = {
  apiName: 'computeParticipationMatch',
  type: 'action',
  unsanitizedApiName: 'compute-participation-match',
  osdkMetadata: $osdkMetadata,
};
