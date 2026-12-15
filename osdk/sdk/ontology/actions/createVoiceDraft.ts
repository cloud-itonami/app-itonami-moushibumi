import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createVoiceDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftBody: {
      displayName: 'DraftBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftStatus: {
      displayName: 'DraftStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    draftTitle: {
      displayName: 'DraftTitle';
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
    isConsentGranted: {
      displayName: 'IsConsentGranted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetAssembly: {
      displayName: 'TargetAssembly';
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
   * Initiate a new petition or memorial draft under an active ParticipationSession, enforcing consent-scope validation before creation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftBody: ActionParam.PrimitiveType<'string'>;

    readonly draftStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly draftTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsentGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetAssembly: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new petition or memorial draft under an active ParticipationSession, enforcing consent-scope validation before creation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createVoiceDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createVoiceDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new petition or memorial draft under an active ParticipationSession, enforcing consent-scope validation before creation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftBody
 * @param {ActionParam.PrimitiveType<"string">} [draftStatus]
 * @param {ActionParam.PrimitiveType<"string">} draftTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsentGranted]
 * @param {ActionParam.PrimitiveType<"string">} targetAssembly
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createVoiceDraft extends ActionDefinition<createVoiceDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createVoiceDraft';
    description: 'Initiate a new petition or memorial draft under an active ParticipationSession, enforcing consent-scope validation before creation.';
    displayName: 'Create Voice Draft';
    modifiedEntities: {
      VoiceDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: createVoiceDraft.ParamsDefinition;
    rid: 'ri.action.create-voice-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-voice-draft';

    signatures: createVoiceDraft.Signatures;
  };
  apiName: 'createVoiceDraft';
  type: 'action';
  unsanitizedApiName: 'create-voice-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const createVoiceDraft: createVoiceDraft = {
  apiName: 'createVoiceDraft',
  type: 'action',
  unsanitizedApiName: 'create-voice-draft',
  osdkMetadata: $osdkMetadata,
};
