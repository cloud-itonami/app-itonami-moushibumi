import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitVoiceDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    draftBody: {
      displayName: 'DraftBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftStatus: {
      displayName: 'DraftStatus';
      multiplicity: false;
      nullable: false;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Transitions a voice draft from DRAFT to SUBMITTED state and creates the associated submission record.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftBody: ActionParam.PrimitiveType<'string'>;

    readonly draftStatus: ActionParam.PrimitiveType<'string'>;

    readonly draftTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsentGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a voice draft from DRAFT to SUBMITTED state and creates the associated submission record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitVoiceDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitVoiceDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a voice draft from DRAFT to SUBMITTED state and creates the associated submission record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftBody
 * @param {ActionParam.PrimitiveType<"string">} draftStatus
 * @param {ActionParam.PrimitiveType<"string">} draftTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsentGranted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitVoiceDraft extends ActionDefinition<submitVoiceDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitVoiceDraft';
    description: 'Transitions a voice draft from DRAFT to SUBMITTED state and creates the associated submission record.';
    displayName: 'Submit Voice Draft';
    modifiedEntities: {
      VoiceDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: submitVoiceDraft.ParamsDefinition;
    rid: 'ri.action.submit-voice-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-voice-draft';

    signatures: submitVoiceDraft.Signatures;
  };
  apiName: 'submitVoiceDraft';
  type: 'action';
  unsanitizedApiName: 'submit-voice-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitVoiceDraft: submitVoiceDraft = {
  apiName: 'submitVoiceDraft',
  type: 'action',
  unsanitizedApiName: 'submit-voice-draft',
  osdkMetadata: $osdkMetadata,
};
