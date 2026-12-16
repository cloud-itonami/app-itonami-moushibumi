import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVoiceDraft = defineObject({
  apiName: "VoiceDraft",
  displayName: "申文草稿",
  pluralDisplayName: "申文草稿s",
  description: "A citizen-authored draft of a petition or comment intended for submission to a governance body.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftTitle: str(),
    draftBody: str(),
    draftStatus: str(),
    isConsentGranted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubmissionRecord = defineObject({
  apiName: "SubmissionRecord",
  displayName: "提出記録",
  pluralDisplayName: "提出記録s",
  description: "An immutable record of a voice draft that has been formally submitted to a governance organ.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submissionId: str(),
    submittedAt: ts(),
    targetOrgan: str(),
    acknowledgmentCode: str(),
    isAcknowledged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipationSession = defineObject({
  apiName: "ParticipationSession",
  displayName: "参加セッション",
  pluralDisplayName: "参加セッションs",
  description: "A time-bounded session in which a citizen participates in a governance process such as public comment or deliberation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionName: str(),
    sessionType: str(),
    opensAt: ts(),
    closesAt: ts(),
    isActive: bool(),
    participantCapacity: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipationTarget = defineObject({
  apiName: "ParticipationTarget",
  displayName: "参加対象",
  pluralDisplayName: "参加対象s",
  description: "A governance organ or process that citizens may participate in through moushibumi.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetName: str(),
    targetJurisdiction: str(),
    isAcceptingSubmissions: bool(),
    registrationDeadline: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipationMatch = defineObject({
  apiName: "ParticipationMatch",
  displayName: "参加マッチ",
  pluralDisplayName: "参加マッチs",
  description: "A computed association between a citizen's voice draft and a suitable participation target or session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matchScore: dbl(),
    matchReason: str(),
    computedAt: ts(),
    isActionable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatusTrack = defineObject({
  apiName: "StatusTrack",
  displayName: "状況追跡",
  pluralDisplayName: "状況追跡s",
  description: "A tracking record that monitors the lifecycle state of a submission from draft through acknowledgment and beyond.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentStage: str(),
    lastTransitionAt: ts(),
    transitionCount: int(),
    isTerminal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVoiceDraftSubmittedAs = defineLink({
  apiName: "voiceDraftSubmittedAs",
  one: {
    object: objVoiceDraft,
    metadata: {
      apiName: "submissionRecords",
      displayName: "submissionRecords",
      pluralDisplayName: "submissionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubmissionRecord,
    metadata: {
      apiName: "sourceDraft",
      displayName: "sourceDraft",
      pluralDisplayName: "sourceDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubmissionTrackedBy = defineLink({
  apiName: "submissionTrackedBy",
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

export const linkParticipationSessionTargets = defineLink({
  apiName: "participationSessionTargets",
  one: {
    object: objParticipationSession,
    metadata: {
      apiName: "participationTargets",
      displayName: "participationTargets",
      pluralDisplayName: "participationTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipationTarget,
    metadata: {
      apiName: "hostingSession",
      displayName: "hostingSession",
      pluralDisplayName: "hostingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipationMatchLinks = defineLink({
  apiName: "participationMatchLinks",
  one: {
    object: objParticipationMatch,
    metadata: {
      apiName: "matchedTargets",
      displayName: "matchedTargets",
      pluralDisplayName: "matchedTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipationTarget,
    metadata: {
      apiName: "matchSource",
      displayName: "matchSource",
      pluralDisplayName: "matchSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipationMatchForDraft = defineLink({
  apiName: "participationMatchForDraft",
  one: {
    object: objParticipationMatch,
    metadata: {
      apiName: "matchedDrafts",
      displayName: "matchedDrafts",
      pluralDisplayName: "matchedDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceDraft,
    metadata: {
      apiName: "matchSource",
      displayName: "matchSource",
      pluralDisplayName: "matchSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "moushibumiCivicParticipationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "moushibumiCivicParticipationGovernedRecords",
      displayName: "moushibumiCivicParticipationGovernedRecords",
      pluralDisplayName: "moushibumiCivicParticipationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceDraft,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "moushibumiCivicParticipationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "moushibumiCivicParticipationDomainItems",
      displayName: "moushibumiCivicParticipationDomainItems",
      pluralDisplayName: "moushibumiCivicParticipationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceDraft,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateVoiceDraft = defineCreateObjectAction({
  objectType: objVoiceDraft,
  apiName: "create-voice-draft",
  displayName: "Create Voice Draft",
  description: "Creates a new voice draft for a citizen to compose their petition or comment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    draftBody: reqStr(),
    draftStatus: reqStr(),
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
  description: "Transitions a voice draft from DRAFT to SUBMITTED state and creates the associated submission record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    draftBody: reqStr(),
    draftStatus: reqStr(),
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
  description: "Opens a participation session for citizen engagement with a governance target.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionName: reqStr(),
    sessionType: reqStr(),
    opensAt: reqTs(),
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
  description: "Closes an active participation session, preventing further submissions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionName: reqStr(),
    sessionType: reqStr(),
    opensAt: reqTs(),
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
  description: "Computes a relevance match between a voice draft and eligible participation targets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matchScore: reqDbl(),
    matchReason: reqStr(),
    computedAt: reqTs(),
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
  description: "Advances the status track to the next lifecycle stage for a tracked submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentStage: reqStr(),
    lastTransitionAt: reqTs(),
    transitionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
