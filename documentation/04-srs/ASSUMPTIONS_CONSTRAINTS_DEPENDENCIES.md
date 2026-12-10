# Assumptions, Constraints & Dependencies

**Document ID:** DOC-04-SUP-4  
**Parent Document:** [DOC-04 Software Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

---

## 1. Assumptions Register

| ID | Assumption | Source / Origin | Validation Method | Impact if Incorrect | Status |
|---|---|---|---|---|---|
| **SRS-A-001** | Expo SDK 54 (`expo-sqlite`, `expo-notifications`, `expo-router`) supports required local persistence and local notification scheduling in Android development builds. | `package.json`, `ADR-001` | Technical feasibility spike & dev-build test (`DOC-12`) | High — may require native Android notification/SQLite adjustments | Open |
| **SRS-A-002** | Target Android devices expose hardware step counters (`TYPE_STEP_COUNTER`) or can cleanly fall back via capability detection. | `DOC-01` `A-002`, `PA-007` | Physical-device matrix test (`modules/step-sensors`) | Medium — increases reliance on unavailable-sensor fallback UX | Open |
| **SRS-A-003** | Camera PPG frame processing can be isolated in a native/development-build module (`modules/ppg-camera`) without Expo Go. | `ADR-001`, `RSK-003` | PPG feasibility prototype & validation protocol (`DOC-14`) | High — PPG remains gated/deferred if unvalidated | Open |
| **SRS-A-004** | Users accept manual JSON/CSV local export in Release 1 before automated encrypted backup/restore in Release 2. | `PA-003` | User validation plan (`DOC-03`) | Medium — may pull encrypted local backup into R1 | Open |
| **SRS-A-005** | English-first UI covers initial Pakistan + international launch cohorts prior to Release 3 localization. | `PD-002`, `PA-005` | Local Pakistan user interviews | Medium-High — affects non-English adoption | Open |

---

## 2. Constraints Register

| ID | Category | Constraint | Source |
|---|---|---|---|
| **CON-001** | Business / Product | Application must remain completely free with zero advertisements and no mandatory account. | `DOC-01`, `ADR-002` |
| **CON-002** | Regulatory / Safety | Must not make medical diagnostic, treatment, or emergency-monitoring claims. | `DOC-01`, `ADR-003` |
| **CON-003** | Technical Stack | Android-first, iOS-ready React Native + Expo + TypeScript + local SQLite architecture. | `ADR-001`, `package.json` |
| **CON-004** | Platform / Tooling | Expo Go cannot host custom native sensor/camera frame-processing modules; dev builds (`expo-dev-client`) required for native phases. | `README.md`, `RSK-003` |
| **CON-005** | Android OS | OEM battery optimizations (Doze, background limits) restrict background execution and exact-time notification delivery. | `RSK-002`, `SRC-016` |
| **CON-006** | Privacy | Zero unconsented external health data transmission; zero raw camera frame storage. | `SECURITY.md`, `PRIVACY_NOTES.md` |

---

## 3. Dependencies Register

| ID | Dependency | Dependent Requirements | Owner | Target Resolution |
|---|---|---|---|---|
| **DEP-001** | Product Owner approval of `PD-001` (vision, 3-release scope, KPI targets) & `PD-002` (PPG gate, dual-track English launch). | `FR-ONB-001`, `FR-PPG-*`, `DOC-04` sign-off | Product Owner | Before `DOC-05` / Development |
| **DEP-002** | Minimum Android API level & physical test-device matrix (`OI-003`, `OI-008`). | `FR-ACT-*`, `NFR-COMP-001`, `NFR-PERF-001` | Architecture (`DOC-12`) | `DOC-12` |
| **DEP-003** | SQLite encryption-at-rest & Android `allowBackup` design (`OI-005`, `RSK-004`). | `NFR-SEC-001`, `FR-PRV-001` | Security (`DOC-15`) | `DOC-15` |
| **DEP-004** | Written PPG validation protocol, error thresholds, and reference-device study (`OI-007`, `RSK-001`). | `FR-PPG-001`–`FR-PPG-005` | Health Algorithms (`DOC-14`) | Before enabling PPG flag |
| **DEP-005** | Final commercial product name and Android `package` / iOS `bundleIdentifier` (`PD-006`, `OI-004`). | `app.json`, Play Store listing | Product Owner | Before dev-build distribution |

---

## 4. Risks Linked to `RISK_REGISTER.md`

- `RSK-001` (Camera PPG accuracy) -> `FR-PPG-003`, `FR-PPG-005`, `DEP-004`.
- `RSK-002` (Android OEM background/Doze restrictions) -> `FR-ACT-002`, `FR-ACT-005`, `FR-REM-004`, `FR-REM-005`.
- `RSK-003` (Expo Go vs. dev build for native modules) -> `CON-004`, `FR-ACT-001`, `FR-PPG-001`.
- `RSK-004` (Unencrypted SQLite & backup exposure) -> `NFR-SEC-001`, `DEP-003`.
- `RSK-005` (No Git repository initialized) -> Configuration management / CI readiness.
- `RSK-006` (Placeholder `com.example.wellnesscompanion` ID) -> `DEP-005`.
