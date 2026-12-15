# DOC-15 — Privacy, Security & Compliance

| Field | Value |
|---|---|
| **Document ID** | `DOC-15` (`DOC15-01`) |
| **Version** | `0.1.0` |
| **Status** | `Draft` |
| **Date** | `2026-12-15` |
| **Product** | Wellness Companion *(working name; final branding pending `PD-006`)* |
| **Phase** | Phase 5.1 — Privacy, Security & Compliance |
| **Core Stack Baseline** | React Native `0.81.5`, Expo SDK `54`, TypeScript `~5.9.2`, `expo-sqlite ~16.0.0` |

---

## 1. Purpose, Scope & Principles

This specification defines the **Privacy, Security & Compliance (`DOC-15`)** blueprint for **Wellness Companion**, translating `DOC-01`–`DOC-14`, `SECURITY.md`, and `PRIVACY_NOTES.md` into actionable controls, threat models, data lifecycle safeguards, security tests, and regulatory assessments.

- **Core Principles:** Data minimization, no mandatory account (`PD-001`), 100% offline R1 operation, zero third-party ad/analytics SDKs, transparent permissions, non-diagnostic framing, and honest security claims (no unverified encryption or compliance claims).
- **Documentation-Only Scope:** No encryption, backup rules, auth, telemetry, or code changes were implemented.

---

## 2. Release Security Scope

- **Release 1 Core:** Local-only SQLite boundary, least-privilege permissions (`ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`), non-PII logging, temp export cleanup (`FR-PRV-002`), and wipe + OS notification reconciliation (`FR-PRV-003`).
- **Conditional R1-Gated (`PD-002`):** Isolated `CAMERA` permission, RAM-only `YUV_420_888` processing, immediate hardware release, and pre-release privacy/SaMD review.
- **Deferred R2 / R3:** Optional in-app biometric lock (R2), encrypted backup/restore (R2), and optional encrypted cloud sync + authentication (R3).

---

## 3. Document Index (`18` Deliverables — All `Draft`)

| # | Code | File | Focus |
|---|---|---|---|
| 1 | `DOC15-01` | [`README.md`](./README.md) | Master overview, scope, governance, index |
| 2 | `DOC15-02` | [`PRIVACY_POLICY_AND_DATA_PROTECTION_PRINCIPLES.md`](./PRIVACY_POLICY_AND_DATA_PROTECTION_PRINCIPLES.md) | Privacy-by-design principles & Privacy Policy outline |
| 3 | `DOC15-03` | [`DATA_CLASSIFICATION_AND_INVENTORY.md`](./DATA_CLASSIFICATION_AND_INVENTORY.md) | Complete data inventory mapped 1:1 to `DOC-13` |
| 4 | `DOC15-04` | [`DATA_FLOW_AND_PRIVACY_BOUNDARIES.md`](./DATA_FLOW_AND_PRIVACY_BOUNDARIES.md) | Data flows, trust boundaries, Mermaid diagrams |
| 5 | `DOC15-05` | [`THREAT_MODEL_AND_RISK_ASSESSMENT.md`](./THREAT_MODEL_AND_RISK_ASSESSMENT.md) | STRIDE + mobile threat model (`THR-001`–`010`) |
| 6 | `DOC15-06` | [`MOBILE_APPLICATION_SECURITY_ARCHITECTURE.md`](./MOBILE_APPLICATION_SECURITY_ARCHITECTURE.md) | 5-layer security controls & build/signing boundaries |
| 7 | `DOC15-07` | [`SQLITE_ENCRYPTION_AND_LOCAL_STORAGE_SECURITY.md`](./SQLITE_ENCRYPTION_AND_LOCAL_STORAGE_SECURITY.md) | Standard SQLite vs. SQLCipher + `SecureStore` (`OI-005`) |
| 8 | `DOC15-08` | [`ANDROID_PERMISSIONS_AND_PLATFORM_PRIVACY.md`](./ANDROID_PERMISSIONS_AND_PLATFORM_PRIVACY.md) | Least-privilege Android permissions & revocation |
| 9 | `DOC15-09` | [`CAMERA_PPG_PRIVACY_AND_HEALTH_DATA_PROTECTION.md`](./CAMERA_PPG_PRIVACY_AND_HEALTH_DATA_PROTECTION.md) | Gated PPG RAM-only boundary & release checklist |
| 10 | `DOC15-10` | [`AUTHENTICATION_SECRETS_AND_KEY_MANAGEMENT.md`](./AUTHENTICATION_SECRETS_AND_KEY_MANAGEMENT.md) | No-account trust model, signing keys, R3 cloud impact |
| 11 | `DOC15-11` | [`LOGGING_MONITORING_AND_DIAGNOSTIC_PRIVACY.md`](./LOGGING_MONITORING_AND_DIAGNOSTIC_PRIVACY.md) | Zero-telemetry policy & safe/unsafe logging examples |
| 12 | `DOC15-12` | [`DATA_RETENTION_EXPORT_AND_DELETION_SECURITY.md`](./DATA_RETENTION_EXPORT_AND_DELETION_SECURITY.md) | Export temp-file cleanup & non-atomic wipe recovery |
| 13 | `DOC15-13` | [`ANDROID_BACKUP_RESTORE_AND_DEVICE_MIGRATION.md`](./ANDROID_BACKUP_RESTORE_AND_DEVICE_MIGRATION.md) | Android 12+ `dataExtractionRules` & Auto Backup options |
| 14 | `DOC15-14` | [`APPLICATION_SECURITY_TESTING_AND_VERIFICATION.md`](./APPLICATION_SECURITY_TESTING_AND_VERIFICATION.md) | `SEC-TC-01`–`09` security test catalogue (`Not Tested`) |
| 15 | `DOC15-15` | [`LEGAL_REGULATORY_AND_PLATFORM_COMPLIANCE.md`](./LEGAL_REGULATORY_AND_PLATFORM_COMPLIANCE.md) | Pakistan, EU GDPR, US FTC/HIPAA, Google Play, SaMD |
| 16 | `DOC15-16` | [`SECURITY_INCIDENT_AND_BREACH_RESPONSE_PLAN.md`](./SECURITY_INCIDENT_AND_BREACH_RESPONSE_PLAN.md) | Small-team incident severity, containment, rollback |
| 17 | `DOC15-17` | [`SECURITY_GOVERNANCE_AND_SECURE_DEVELOPMENT_LIFECYCLE.md`](./SECURITY_GOVERNANCE_AND_SECURE_DEVELOPMENT_LIFECYCLE.md) | Existing CI vs. proposed PR/release security gates |
| 18 | `DOC15-18` | [`SECURITY_DECISION_RECORDS_TRACEABILITY_AND_OPEN_ISSUES.md`](./SECURITY_DECISION_RECORDS_TRACEABILITY_AND_OPEN_ISSUES.md) | `ADR-SEC-001`–`008`, traceability, `SEC-OI-001`–`007` |

---

## 4. Governance & Next Phase

- **Preserved Pending Decisions:** `PD-001`, `PD-002`, `PD-006`, `OI-003`–`010`, `ARCH-OI-001`–`008`, `DB-OI-001`–`006`, `SEN-OI-001`–`006`, and `SEC-OI-001`–`007`.
- **Next Recommended Phase:** **Phase 5.2 — `DOC-16`: Engineering Quality, Testing & Release Strategy** *(do not begin until authorized)*.
