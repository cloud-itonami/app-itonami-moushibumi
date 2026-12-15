import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-moushibumi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVoiceDraft = defineObject({
  apiName: "VoiceDraft",
  displayName: "Voice Draft (声草稿)",
  pluralDisplayName: "Voice Draft (声草稿)s",
  description: "A citizen-authored draft of a petition (請願書) or memorial (陳情) prepared for submission to a legislative body.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftTitle: str(),
    draftBody: str(),
    targetAssembly: str(),
    draftStatus: str(),
    isConsentGranted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubmissionRecord = defineObject({
  apiName: "SubmissionRecord",
  displayName: "Submission Record (提出記録)",
  pluralDisplayName: "Submission Record (提出記録)s",
  description: "An immutable record of a formally submitted petition or memorial, including submission metadata and acknowledgment tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submissionId: str(),
    sourceDraftId: str(),
    submittedAt: ts(),
    acknowledgmentReceived: bool(),
    introducingMemberId: str(),
    submissionChannel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipationSession = defineObject({
  apiName: "ParticipationSession",
  displayName: "Participation Session (参加セッション)",
  pluralDisplayName: "Participation Session (参加セッション)s",
  description: "A bounded session in which a consenting member engages with a participation channel, tracking session lifecycle and consent state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionId: str(),
    memberDid: str(),
    sessionChannel: str(),
    consentScope: str(),
    isActive: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipationTarget = defineObject({
  apiName: "ParticipationTarget",
  displayName: "Participation Target (参加対象)",
  pluralDisplayName: "Participation Target (参加対象)s",
  description: "A governance organ or electoral body that a participation session targets, with metadata about its jurisdiction and participation rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetId: str(),
    targetName: str(),
    jurisdictionLevel: str(),
    acceptsPetitions: bool(),
    requiresIntroducingMember: bool(),
    electionCycleDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatusTrack = defineObject({
  apiName: "StatusTrack",
  displayName: "Status Track (状況追跡)",
  pluralDisplayName: "Status Track (状況追跡)s",
  description: "A tracking record that monitors the lifecycle state of a submission through the governance pipeline, emitting state-machine transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackId: str(),
    linkedSubmissionId: str(),
    currentState: str(),
    previousState: str(),
    transitionCount: int(),
    lastTransitionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipationMatch = defineObject({
  apiName: "ParticipationMatch",
  displayName: "Participation Match (参加適合)",
  pluralDisplayName: "Participation Match (参加適合)s",
  description: "A matching record that associates a member's participation session with an eligible participation target based on jurisdiction, consent scope, and channel rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matchId: str(),
    sessionId: str(),
    targetId: str(),
    matchScore: dbl(),
    isEligible: bool(),
    matchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDraftOriginatesSubmission = defineLink({
  apiName: "draftOriginatesSubmission",
  one: {
    object: objVoiceDraft,
    metadata: {
      apiName: "submissions",
      displayName: "submissions",
      pluralDisplayName: "submissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubmissionRecord,
    metadata: {
      apiName: "originatingDraft",
      displayName: "originatingDraft",
      pluralDisplayName: "originatingDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionTargetsParticipation = defineLink({
  apiName: "sessionTargetsParticipation",
  one: {
    object: objParticipationSession,
    metadata: {
      apiName: "targets",
      displayName: "targets",
      pluralDisplayName: "targets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipationTarget,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubmissionTrackedByStatus = defineLink({
  apiName: "submissionTrackedByStatus",
  one: {
    object: objSubmissionRecord,
    metadata: {
      apiName: "statusTracks",
      displayName: "statusTracks",
      pluralDisplayName: "statusTracks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatusTrack,
    metadata: {
      apiName: "trackedSubmission",
      displayName: "trackedSubmission",
      pluralDisplayName: "trackedSubmission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionMatchedToTarget = defineLink({
  apiName: "sessionMatchedToTarget",
  one: {
    object: objParticipationSession,
    metadata: {
      apiName: "matches",
      displayName: "matches",
      pluralDisplayName: "matches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipationMatch,
    metadata: {
      apiName: "matchedSession",
      displayName: "matchedSession",
      pluralDisplayName: "matchedSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchReferencesTarget = defineLink({
  apiName: "matchReferencesTarget",
  one: {
    object: objParticipationMatch,
    metadata: {
      apiName: "targets",
      displayName: "targets",
      pluralDisplayName: "targets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipationTarget,
    metadata: {
      apiName: "matches",
      displayName: "matches",
      pluralDisplayName: "matches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateVoiceDraft = defineCreateObjectAction({
  objectType: objVoiceDraft,
  apiName: "create-voice-draft",
  displayName: "Create Voice Draft",
  description: "Initiate a new petition or memorial draft under an active ParticipationSession, enforcing consent-scope validation before creation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    draftBody: reqStr(),
    targetAssembly: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitVoiceDraft = defineCreateObjectAction({
  objectType: objVoiceDraft,
  apiName: "submit-voice-draft",
  displayName: "Submit Voice Draft",
  description: "Transition a VoiceDraft from 'ready' to 'submitted' state, creating the corresponding SubmissionRecord and verifying introducing-member requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    draftBody: reqStr(),
    targetAssembly: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenParticipationSession = defineCreateObjectAction({
  objectType: objParticipationSession,
  apiName: "open-participation-session",
  displayName: "Open Participation Session",
  description: "Begin a new participation session for a member, binding consent scope and channel type before any draft or submission activity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    memberDid: reqStr(),
    sessionChannel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceStatusTrack = defineCreateObjectAction({
  objectType: objStatusTrack,
  apiName: "advance-status-track",
  displayName: "Advance Status Track",
  description: "Record a state-machine transition on a StatusTrack, enforcing valid transition paths and incrementing the transition counter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackId: reqStr(),
    linkedSubmissionId: reqStr(),
    currentState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeParticipationMatch = defineCreateObjectAction({
  objectType: objParticipationMatch,
  apiName: "compute-participation-match",
  displayName: "Compute Participation Match",
  description: "Evaluate eligibility and compatibility between a ParticipationSession and a ParticipationTarget, producing a match record with score and eligibility flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matchId: reqStr(),
    sessionId: reqStr(),
    targetId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseParticipationSession = defineCreateObjectAction({
  objectType: objParticipationSession,
  apiName: "close-participation-session",
  displayName: "Close Participation Session",
  description: "End an active ParticipationSession, revoking consent scope and preventing further draft or submission actions under this session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    memberDid: reqStr(),
    sessionChannel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
