export const REPO_FULL_NAME = "cloud-itonami/app-itonami-moushibumi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-moushibumi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.moushibumicivicparticipation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMoushibumi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Moushibumi Democratic-Participation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for citizen-initiated democratic participation channels — election information, petition drafting, and voice submission — governed by consent-bound, neutrality-enforced state-machine transiti" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "StatusTrack": "entityId",
  "ParticipationMatch": "entityId"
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
  "advance-status-track": {
    "objectType": "StatusTrack",
    "primaryKey": "entityId"
  },
  "compute-participation-match": {
    "objectType": "ParticipationMatch",
    "primaryKey": "entityId"
  },
  "close-participation-session": {
    "objectType": "ParticipationSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
