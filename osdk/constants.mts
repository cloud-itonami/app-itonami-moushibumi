export const REPO_FULL_NAME = "cloud-itonami/app-itonami-moushibumi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-moushibumi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.moushibumicivicparticipation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMoushibumi" as const;
export const ONTOLOGY_DISPLAY_NAME = "申文 Democratic-Participation Concierge" as const;
export const ONTOLOGY_SUMMARY = "Ontology for citizen-initiated democratic participation — voice drafts, submission records, participation sessions, and status tracking within the moushibumi concierge domain." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "moushibumiCivicParticipationToRepositoryAnchor",
    "fromObject": "VoiceDraft",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "moushibumiCivicParticipationToCanonicalParent",
    "fromObject": "VoiceDraft",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/moushibumi-civic-participation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VoiceDraft": "entityId",
  "SubmissionRecord": "entityId",
  "ParticipationSession": "entityId",
  "ParticipationTarget": "entityId",
  "ParticipationMatch": "entityId",
  "StatusTrack": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-voice-draft": {
    "objectType": "VoiceDraft",
    "primaryKey": "entityId"
  },
  "submit-voice-draft": {
    "objectType": "VoiceDraft",
    "primaryKey": "entityId"
  },
  "open-participation-session": {
    "objectType": "ParticipationSession",
    "primaryKey": "entityId"
  },
  "close-participation-session": {
    "objectType": "ParticipationSession",
    "primaryKey": "entityId"
  },
  "compute-participation-match": {
    "objectType": "ParticipationMatch",
    "primaryKey": "entityId"
  },
  "advance-status-track": {
    "objectType": "StatusTrack",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
