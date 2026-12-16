<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-moushibumi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-moushibumi-v1`
- **Display Name**: 申文 Democratic-Participation Concierge
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `moushibumiCivicParticipationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `moushibumiCivicParticipationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VoiceDraft` (PK: `entityId`) — A citizen-authored draft of a petition or comment intended for submission to a governance body.
- `SubmissionRecord` (PK: `entityId`) — An immutable record of a voice draft that has been formally submitted to a governance organ.
- `ParticipationSession` (PK: `entityId`) — A time-bounded session in which a citizen participates in a governance process such as public comment or deliberation.
- `ParticipationTarget` (PK: `entityId`) — A governance organ or process that citizens may participate in through moushibumi.
- `ParticipationMatch` (PK: `entityId`) — A computed association between a citizen's voice draft and a suitable participation target or session.
- `StatusTrack` (PK: `entityId`) — A tracking record that monitors the lifecycle state of a submission from draft through acknowledgment and beyond.
