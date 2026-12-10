# Non-Functional Requirements Specification (NFR)

---

## SECTION 01 — Document Control

| Field | Value |
|---|---|
| **Document ID** | DOC-06 |
| **Document Title** | Non-Functional Requirements Specification |
| **Product** | Wellness Companion *(working name; final name pending `PD-001` / `OI-004`)* |
| **Version** | 1.0 |
| **Status** | **Draft** *(Not yet Reviewed or Approved)* |
| **Creation Date** | 2026-12-11 |
| **Last Updated** | 2026-12-11 |
| **Prepared For** | Product Owner, Architecture, Security, Accessibility, Engineering, and QA Teams |
| **Approval Status** | Pending Product Owner & Engineering Review |
| **Supporting Deliverables** | [DETAILED_NFR_CATALOGUE.md](./DETAILED_NFR_CATALOGUE.md) \| [QUALITY_TARGETS_REGISTER.md](./QUALITY_TARGETS_REGISTER.md) \| [NFR_VERIFICATION_AND_TEST_PLAN.md](./NFR_VERIFICATION_AND_TEST_PLAN.md) \| [NFR_TRACEABILITY_MATRIX.md](./NFR_TRACEABILITY_MATRIX.md) \| [NFR_OPEN_ISSUES_AND_DEPENDENCIES.md](./NFR_OPEN_ISSUES_AND_DEPENDENCIES.md) |
| **Upstream Baselines** | [DOC-01](../01-product-vision/README.md) \| [DOC-02](../02-market-research/README.md) \| [DOC-03](../03-user-personas/README.md) \| [DOC-04 SRS](../04-srs/README.md) \| [DOC-05](../05-functional-requirements/README.md) \| [ENGINEERING_STANDARDS.md](../../ENGINEERING_STANDARDS.md) \| [SECURITY.md](../../SECURITY.md) \| [PRIVACY_NOTES.md](../../PRIVACY_NOTES.md) \| [RISK_REGISTER.md](../../RISK_REGISTER.md) |

### Revision History
| Version | Date | Status | Summary |
|---|---|---|---|
| 0.1 | 2026-12-10 | Draft template | Initial documentation scaffold. |
| 1.0 | 2026-12-11 | **Draft** | Expanded all 22 `DOC-04` parent NFRs into 50 child NFRs, quality targets register, verification plan, traceability matrix, and open issues. |

---

## SECTION 02 — Purpose and Scope

- **Functional vs. Non-Functional:** `DOC-04` and `DOC-05` define *what* Wellness Companion does (features, workflows, rules). `DOC-06` defines *how well* it must perform across 14 quality attributes—performance, reliability, availability, security, privacy, accessibility, usability, compatibility, offline capability, battery efficiency, maintainability, data integrity, recoverability, and extensibility.
- **Release Coverage:** Applies primarily to Release 1 MVP (`R1`), conditional Camera PPG (`Conditional`), and architectural readiness for Releases 2–3 (`R2`/`R3`) without promoting deferred features into R1.
- **Handling Unresolved Targets:** Unbenchmarked targets are explicitly labeled **Proposed Target** or **Unspecified** in [QUALITY_TARGETS_REGISTER.md](./QUALITY_TARGETS_REGISTER.md) and never represented as approved commitments.

---

## SECTION 03 — Quality Attribute Model

| Attribute | Meaning & Product Relevance | User Impact | Key Risks | Verification Approach |
|---|---|---|---|---|
| **1. Performance** | Startup, transition, and local SQLite speed | Prevents frustration on budget Android (`P-05`) | Slow cold start / UI jank | Cold/warm traces & DB benchmarks |
| **2. Reliability** | Crash resistance & persistent local state | Builds trust in daily tracking | Data loss on restart/migration | Restart/reboot & fault-injection QA |
| **3. Availability** | Local feature readiness vs. OS background limits | App always opens offline | OEM battery killers (`RSK-002`) | Fault isolation & OEM matrix QA |
| **4. Security** | Protecting stored data, logs, secrets, and camera | Prevents unauthorized data exposure | Unencrypted SQLite (`RSK-004`) | Security audit, logcat & `npm audit` |
| **5. Privacy** | Data minimization, local-only, user deletion | Core trust pillar (`P-03`, `OBJ-06`) | Unconsented transmission / ad SDKs | Network proxy & DB wipe QA |
| **6. Accessibility** | TalkBack, 48dp+ targets, 200% font, contrast | Inclusion for all ages (`P-04`, `SRC-019`) | Clipped text / unreachable controls | Layout bounds, 200% scale & TalkBack |
| **7. Usability** | <=2-tap logging, flat nav, plain copy | Prevents entry burnout (`SRC-021`) | Jargon & notification fatigue | Moderated usability tests (`DOC-03`) |
| **8. Compatibility** | Android OEM/sensor diversity + iOS-ready code | Serves budget & mid-range users (`SRC-018`) | Missing sensors / API mismatches | Physical-device matrix (`OI-008`) |
| **9. Offline Capability** | 100% R1 function without internet | Works in transit / low data (`P-05`) | Accidental network dependencies | Full airplane-mode E2E QA |
| **10. Battery Efficiency** | Hardware step deltas, no GPS, bounded PPG | Prevents battery-drain uninstalls (`SRC-015`) | Continuous polling / torch heat | 24h Battery Historian profiling |
| **11. Maintainability** | Strict TS, layered code, CI gates | Sustainable evolution (`ENGINEERING_STANDARDS`) | Tightly coupled UI/SQLite/native | `typecheck`, `lint`, `jest`, PR review |
| **12. Data Integrity** | Atomic writes, date/timezone/reboot accuracy | Accurate daily totals & history | Double-counted steps / orphan rows | Unit & migration upgrade tests |
| **13. Recoverability** | Safe handling of DB, sensor, or export errors | Zero silent crashes or corruption | Corrupted state on interruption | Fault-injection & recovery QA |
| **14. Extensibility** | Cleanly adding R2/R3 without R1 bloat | Supports trends, PDFs, Health Connect later | Premature dependencies in MVP | Architecture review (`DOC-12`) |

---

## SECTION 04 — Performance Requirements (`NFR-PERF-001`–`002`)

Expanded into **6 child NFRs** (`NFR-PERF-001.01`–`NFR-PERF-002.03`) in [DETAILED_NFR_CATALOGUE.md](./DETAILED_NFR_CATALOGUE.md#1-performance-nfr-perf-001002---6-child-nfrs):
- **Startup & Navigation:** Cold start `< 2.0s` *(Proposed Target, `QT-001`)*, warm resume `< 500ms` *(Proposed Target, `QT-002`)*, screen transitions `< 300ms` *(Proposed Target)* on the reference mid-range Android device in airplane mode (`OI-008`).
- **Dashboard & Database:** Daily aggregate SQLite read `< 150ms` *(Proposed Target, `QT-003`)* on 90-day data; 1-tap logging commit `< 100ms` *(Proposed Target, `QT-004`)*; indexed/paginated history queries `< 250ms` *(Proposed Target)* on 365+ days.
- **Sensors:** Motion sensor initialization and gated PPG initialization must never block the main UI thread.

---

## SECTION 05 — Reliability and Availability Requirements (`NFR-REL-001`–`003`)

Expanded into **7 child NFRs** (`NFR-REL-001.01`–`NFR-REL-003.03`):
- **Stability & Persistence:** `0%` committed-data loss across force-close/reboot cycles (`NFR-REL-001.01`); `>= 99.5%` crash-free sessions *(Proposed Target, `QT-005`)*.
- **Failure Recovery & Atomicity:** SQLite init/migration errors caught with transaction rollback and retry UI (`NFR-REL-002.01`–`.02`).
- **Modular Fault Isolation & Availability Distinction:** Failure of gated Camera PPG, step sensors, or notifications never blocks unrelated core features (`NFR-REL-003.01`). Local app availability is distinct from OS-restricted background execution and non-exact Android notification delivery (`NFR-REL-003.02`–`.03`); 100% availability is never claimed.

---

## SECTION 06 — Security Requirements (`NFR-SEC-001`–`003`)

Expanded into **7 child NFRs** (`NFR-SEC-001.01`–`NFR-SEC-003.03`):
- **Local Data & Backup:** Encryption-at-rest, OS keychain key lifecycle, and Android `allowBackup` policy must be resolved in `DOC-15` (`OI-005`, `RSK-004`) before production release—SQLite is not assumed encrypted by default (`NFR-SEC-001.01`–`.02`).
- **Application & Log Hygiene:** Zero health records, notes, or raw PPG frames in logs (`NFR-SEC-002.01`); parameterized SQLite queries and `VR-001`–`005` validation (`NFR-SEC-002.02`); zero hardcoded secrets (`NFR-SEC-003.01`); zero ad SDKs (`NFR-SEC-003.02`).
- **Camera Security (Conditional):** Camera and torch acquired only during active user scan and released immediately on exit/background (`NFR-SEC-003.03`).

---

## SECTION 07 — Privacy Requirements (`NFR-PRV-001`–`002`)

*Distinction:* **Security** protects data from unauthorized access; **Privacy** governs what data is collected, why, where it lives, and how users control it. Expanded into **5 child NFRs** (`NFR-PRV-001.01`–`NFR-PRV-002.02`):
- Zero unconsented external health data transmission and zero mandatory accounts (`NFR-PRV-001.01`).
- Data minimization and just-in-time permission rationale (`NFR-PRV-001.02`).
- User-initiated export and verified `0`-row, `0`-notification full deletion (`NFR-PRV-001.03`).
- In-memory-only PPG camera frame processing (`NFR-PRV-002.01`) and zero undisclosed telemetry/analytics SDKs (`NFR-PRV-002.02`). Local storage alone is not treated as complete privacy without backup/encryption controls (`OI-005`).

---

## SECTION 08 — Accessibility Requirements (`NFR-ACC-001`–`004`)

Expanded into **6 child NFRs** (`NFR-ACC-001.01`–`NFR-ACC-004.02`) grounded in `SRC-019` and `SRC-020`:
- **Motor:** Minimum `48dp x 48dp` (Android) / `44pt x 44pt` (iOS) touch targets with spacing (`NFR-ACC-001.01`); single-tap interactions without precision gestures (`NFR-ACC-001.02`).
- **Dynamic Text & Visual:** `sp`-scaled typography supporting up to `200%` system font scaling with zero clipping/overlap (`NFR-ACC-002.01`); WCAG AA contrast (`NFR-ACC-004.01`); non-color-only status cues (`NFR-ACC-004.02`).
- **Screen Readers:** Complete `accessibilityLabel`, `accessibilityRole`, logical focus order, and announced errors for TalkBack/VoiceOver (`NFR-ACC-003.01`). Compliance is claimed only after physical TalkBack/VoiceOver & 200% scaling QA.

---

## SECTION 09 — Usability Requirements (`NFR-USE-001`–`002`)

Expanded into **4 child NFRs** (`NFR-USE-001.01`–`NFR-USE-002.02`):
- `<= 2`-tap preset water logging and `< 30s` daily check-in *(Proposed Target, `QT-012`)*; flat 4-tab navigation with undo/edit and non-punitive feedback; plain jargon-free copy; zero diagnostic or treatment claims (`ADR-003`). Validated via `USER_RESEARCH_VALIDATION_PLAN.md`.

---

## SECTION 10 — Compatibility Requirements (`NFR-COMP-001`–`002`)

Expanded into **5 child NFRs** (`NFR-COMP-001.01`–`NFR-COMP-002.02`):
- **Android:** Minimum Android API (`OI-003`) and physical OEM device matrix (`OI-008`) remain open; must adapt to compact/large screens, Android 13+ notification permissions, OEM battery restrictions, and missing step/camera/torch hardware.
- **iOS Readiness & Expo:** Shared TypeScript/React Native domain and UI layers isolate native code in `modules/` (`NFR-COMP-002.01`); Expo SDK 54 dependencies remain aligned (`ADR-004`), with dev builds required for native modules (`RSK-003`).

---

## SECTION 11 — Offline and Connectivity Requirements (`NFR-OFF-001`)

Expanded into **3 child NFRs** (`NFR-OFF-001.01`–`NFR-OFF-001.03`):
- 100% of Release 1 features operate in airplane mode (`NFR-OFF-001.01`) with zero misleading network-error banners or remote-blocking spinners (`NFR-OFF-001.02`). Any future R3 cloud sync remains strictly opt-in and isolated (`NFR-OFF-001.03`).

---

## SECTION 12 — Battery and Resource Efficiency (`NFR-BAT-001`)

Expanded into **3 child NFRs** (`NFR-BAT-001.01`–`NFR-BAT-001.03`):
- Hardware step counter without continuous GPS polling targeting `< 2%` daily background battery *(Proposed Target, `QT-013`)*; OS-native notification scheduling without custom wake-locks; bounded PPG camera/torch sessions with zero background camera execution.

---

## SECTION 13 — Data Integrity and Persistence (`NFR-REL-001`, `NFR-REL-002`, `NFR-MNT-002`)

- SQLite writes for multi-table operations (migrations, full wipe) execute inside atomic transactions (`NFR-REL-002.02`).
- Canonical `amount_ml` storage (`BR-011`), local `YYYY-MM-DD` date partitioning (`BR-001`), reboot-safe step delta tracking (`BR-006`), and versioned migrations (`NFR-MNT-002.01`) preserve integrity across updates, timezone changes, and restarts. *(Full schema belongs in `DOC-13`.)*

---

## SECTION 14 — Maintainability and Extensibility (`NFR-MNT-001`–`002`)

- Enforces `strict: true` TypeScript, separation of UI (`app/`, `src/components/`), logic (`src/features/`, `src/services/`), persistence (`src/database/`), and native bridges (`modules/`), plus green CI (`typecheck`, `lint`, `jest`) per [ENGINEERING_STANDARDS.md](../../ENGINEERING_STANDARDS.md).

---

## SECTION 15 — Recovery and Fault Tolerance (`NFR-REL-002`–`003`)

- Covers DB init/migration rollback (`NFR-REL-002.01`), missing-sensor/camera fallback (`NFR-REL-003.01`), notification reconciliation on launch/timezone/reboot (`NFR-REL-003.02`), and clean temp-file cleanup on export/wipe failure (`VAL-ERR-013`–`014`). No automatic recovery is claimed where unimplemented.

---

## SECTION 16 — Logging, Monitoring and Diagnostics (`NFR-SEC-002`, `NFR-PRV-002`)

- Local diagnostic error handling may log non-sensitive error codes/module names for DB, sensor, permission, notification, or export failures, but **must never** log health metrics, check-in notes, raw camera frames, or secrets (`NFR-SEC-002.01`). Remote crash/analytics SDKs are excluded unless separately privacy-assessed and approved (`NFR-PRV-002.02`).

---

## SECTION 17 — Internationalization and Localization Readiness (`NFR-COMP-002.02`)

- While localization is deferred to Release 3 (`PD-006` pending), R1 layouts must use flexible text containers, avoid hardcoded string concatenation where avoidable, and support `ml`/`oz` and `km`/`mi` formatting so future English, Urdu (RTL), and international translations require minimal rework.

---

## SECTION 18 — NFR Prioritization and Release Mapping

- **Release 1 (`Must` / `Should`):** Security hygiene, privacy controls, offline parity, accessibility (`NFR-ACC-001`–`004`), reliability, maintainability, core performance, and battery efficiency are **mandatory in R1** and must not be deferred.
- **Pre-Release Gates:** `NFR-SEC-001` (`OI-005` encryption/backup) and `NFR-COMP-001.01` (`OI-003`/`OI-008` Android API & device matrix).
- **Conditional:** Camera PPG security/privacy/battery (`NFR-SEC-003.03`, `NFR-PRV-002.01`, `NFR-BAT-001.02`).
- **Deferred (R3):** `NFR-OFF-001.03` (optional E2E cloud sync isolation).

---

## SECTION 19 — NFR Verification and Testing Strategy

Full verification procedures, reference-device requirements, pass/fail criteria, and required evidence across Performance, Reliability, Security, Privacy, Accessibility, Compatibility, and Battery are specified in [NFR_VERIFICATION_AND_TEST_PLAN.md](./NFR_VERIFICATION_AND_TEST_PLAN.md). *No MVP runtime tests are claimed passed.*

---

## SECTION 20 — NFR Traceability Matrix

[NFR_TRACEABILITY_MATRIX.md](./NFR_TRACEABILITY_MATRIX.md) maps all **22 parent NFRs** and **50 child NFRs** to `DOC-01` objectives (`OBJ-01`–`OBJ-08`), `DOC-03` personas (`P-01`–`P-07`), `DOC-04`/`05` functional IDs, `RISK_REGISTER.md` (`RSK-*`), and verification methods, with zero orphaned NFRs.

---

## SECTION 21 — Quality Targets and Open Issues

- **Quality Targets (`QT-001`–`QT-017`):** Centralized in [QUALITY_TARGETS_REGISTER.md](./QUALITY_TARGETS_REGISTER.md), separating **Mandatory Requirements**, **Proposed Targets**, **Approved Active Gate (`QT-014` CI)**, and **Unspecified Targets** (`QT-015` PPG, `QT-016` Android matrix, `QT-017` SQLite encryption).
- **Open Issues (`NFR-OI-001`–`007`):** Tracked in [NFR_OPEN_ISSUES_AND_DEPENDENCIES.md](./NFR_OPEN_ISSUES_AND_DEPENDENCIES.md).

---

## SECTION 22 — Final Quality Requirements Summary

- **Critical R1 Baseline:** 100% offline R1 parity, zero ads/login/unconsented calls, `0%` committed data loss, `>= 48dp` targets + `200%` font scaling + TalkBack semantics, hardware step sensor without GPS, and strict TypeScript/CI gates.
- **Open Blockers Before Production:** SQLite encryption/backup policy (`OI-005`), min Android API (`OI-003`), reference-device matrix (`OI-008`), PPG validation thresholds (`OI-007`), and PO approval of proposed targets (`PD-001`, `PD-002`, `PD-006`).
- **Implications for `DOC-07` (User Stories & Acceptance Criteria):** [DOC-07](../07-user-stories/README.md) must embed these NFRs (especially `48dp` targets, `200%` scaling, TalkBack, offline parity, and non-diagnostic disclaimers) directly into story-level acceptance criteria.
