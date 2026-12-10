# Detailed Non-Functional Requirements Catalogue

**Document ID:** DOC-06-SUP-1  
**Parent Document:** [DOC-06 Non-Functional Requirements Specification](./README.md)  
**Upstream SRS:** [DOC-04 Non-Functional Requirements](../04-srs/NON_FUNCTIONAL_REQUIREMENTS.md)  
**Status:** Draft (Pending Review)  
**Last updated:** 2026-12-11

> **Summary:** Decomposes all **22** parent NFRs from `DOC-04` into **50** verifiable child NFRs (`NFR-*-XXX.YY`). Numerical targets not yet benchmarked on target hardware are explicitly labeled **(Proposed Target)**.

---

## 1. Performance (`NFR-PERF-001`–`002` -> 6 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-PERF-001.01** | `NFR-PERF-001` | Cold Start to Interactive Home | The app shall render an interactive Home dashboard within the startup target on the reference mid-range Android device without network blocking. *Rationale:* Prevents abandonment (`OBJ-08`). | Must / R1 | `< 2.0s` cold start *(Proposed Target)*; airplane mode, mid-range Android (`OI-008`). | Android profiler / cold-start trace | `OI-008` / Proposed |
| **NFR-PERF-001.02** | `NFR-PERF-001` | Warm Start & Foreground Resume | Resuming from background shall refresh current-day totals and render updated UI promptly. *Rationale:* Supports quick check-ins (`P-01`). | Must / R1 | `< 500ms` warm resume *(Proposed Target)*; reference device. | Foreground timing trace | `OI-008` / Proposed |
| **NFR-PERF-001.03** | `NFR-PERF-001` | Screen Transition & Init Responsiveness | Tab switches and stack navigation shall complete without visible frame drops; SQLite init shall not freeze the splash/UI thread. | Must / R1 | `< 300ms` screen transition *(Proposed Target)*. | React Native / Android frame profiler | `OI-008` / Proposed |
| **NFR-PERF-002.01** | `NFR-PERF-002` | Dashboard Local SQLite Read | Aggregating today's steps, water total, and check-in status from SQLite shall complete within target latency. | Must / R1 | `< 150ms` *(Proposed Target)*; 90 days of sample records. | Instrumented DB query benchmark | `DOC-13` / Proposed |
| **NFR-PERF-002.02** | `NFR-PERF-002` | 1-Tap Logging Write Commit | Inserting a `water_logs` or `wellness_checkins` row shall commit and update UI state immediately. | Must / R1 | `< 100ms` *(Proposed Target)*; local SQLite write. | Instrumented DB write test | `DOC-13` / Proposed |
| **NFR-PERF-002.03** | `NFR-PERF-002` | History Query Windowing | Querying historical records across 365+ days shall use indexed date queries/pagination so UI remains responsive. | Should / R1 | `< 250ms` per page *(Proposed Target)*; 365-day seeded DB. | Seeded DB performance test | `DOC-13` / Proposed |

---

## 2. Reliability & Availability (`NFR-REL-001`–`003` -> 7 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-REL-001.01** | `NFR-REL-001` | Force-Close & Reboot Persistence | All committed water logs, check-ins, preferences, and reminder rules shall persist across app force-close and device reboot. | Must / R1 | `0%` data loss across 10 force-close/reboot cycles. | Restart & reboot QA suite | `DOC-13` / Draft |
| **NFR-REL-001.02** | `NFR-REL-001` | Crash-Free Session Stability | The app shall maintain high runtime stability across normal and edge-case offline flows. | Must / R1 | `>= 99.5%` crash-free sessions *(Proposed Target)*; Play Vitals / beta. | Play Vitals & E2E stability tests | `OBJ-08` / Proposed |
| **NFR-REL-002.01** | `NFR-REL-002` | SQLite Init & Migration Failure Recovery | If DB initialization or schema migration fails, the app shall catch the error, preserve prior DB state via transaction rollback, and show a retry UI. | Must / R1 | `0` silent crashes; prior data intact on simulated migration error. | Fault-injection unit/integration test | `DOC-13` / Draft |
| **NFR-REL-002.02** | `NFR-REL-002` | Interrupted Write Atomicity | Multi-step local writes (e.g., full data wipe or migration) shall execute inside SQLite transactions so partial corruption cannot occur on power loss. | Must / R1 | `100%` transactional atomicity for multi-table ops. | Unit/fault-injection test | `DOC-13` / Draft |
| **NFR-REL-003.01** | `NFR-REL-003` | Modular Fault Isolation | Failure or unavailability of step sensors, notifications, or gated Camera PPG shall never prevent hydration logging, check-ins, or history from functioning. | Must / R1 | Core unaffected when sensors/camera/notifications fail. | Fault-injection & device matrix QA | `DOC-05` / Draft |
| **NFR-REL-003.02** | `NFR-REL-003` | Reminder Schedule Reconciliation | On app launch or foreground resume, enabled `reminder_rules` shall reconcile with OS notification queues to recover from timezone shifts or reboots. | Must / R1 | `100%` active rules reconciled on launch. | Unit & device timezone/reboot QA | `FR-REM-004` / Draft |
| **NFR-REL-003.03** | `NFR-REL-003` | Honest Availability Boundaries | Documentation and UI shall distinguish local app availability from OS-restricted background execution and never claim 100% exact-second Android notification delivery. | Should / R1 | Accurate user-facing limitation notices. | Copy & QA review | `RSK-002` / Draft |

---

## 3. Security (`NFR-SEC-001`–`003` -> 7 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-SEC-001.01** | `NFR-SEC-001` | Encryption-at-Rest & Key Lifecycle | Before production launch, local wellness records shall be protected per an approved encryption-at-rest and OS keychain key-management design. | Must (Pre-Release) | Approved encryption design implemented & verified (`OI-005`). | Security architecture & storage audit | `OI-005`, `RSK-004` / **Open** |
| **NFR-SEC-001.02** | `NFR-SEC-001` | Android Backup & Export File Hygiene | Android `allowBackup` behavior shall be explicitly configured to prevent unintended cloud plaintext leakage, and temporary export files shall be cleaned up after sharing. | Must (Pre-Release) | Explicit `allowBackup` policy; `0` stray temp export files. | Manifest & filesystem audit | `OI-005`, `FR-PRV-002` / **Open** |
| **NFR-SEC-002.01** | `NFR-SEC-002` | Privacy-Safe Error & Diagnostic Logging | Logs and error handlers shall never record personal health records, wellness notes, raw camera frames, or secrets. | Must / R1 | `0` health records or secrets in logcat/console output. | Static code audit + runtime logcat scan | `SECURITY.md` / Draft |
| **NFR-SEC-002.02** | `NFR-SEC-002` | Parameterized Queries & Input Sanitization | All SQLite operations shall use parameterized bindings, and all user/import inputs shall pass schema/range validation (`VR-001`–`005`). | Must / R1 | `0` raw string-interpolated SQL user inputs. | Static code review + unit tests | `ENGINEERING_STANDARDS.md` / Draft |
| **NFR-SEC-003.01** | `NFR-SEC-003` | Zero Hardcoded Secrets | Source code, `.env.example`, and client bundles shall contain zero hardcoded API keys, signing keys, or credentials. | Must / R1 | `0` secrets detected in repo or built bundle. | Secret scan + bundle check | `SECURITY.md` / Draft |
| **NFR-SEC-003.02** | `NFR-SEC-003` | Zero Ad SDKs & Dependency Advisory Review | `package.json` and native builds shall contain zero advertising/tracking SDKs, and dependencies shall undergo advisory review before release. | Must / R1 | `0` ad SDKs; high/critical `npm audit` findings triaged. | Dependency & `npm audit` review | `RELEASE_CHECKLIST.md` / Draft |
| **NFR-SEC-003.03** | `NFR-SEC-003` | Camera & Torch Lifecycle Security | When PPG is enabled, camera and torch resources shall be acquired only during active user-initiated scan and released immediately on exit, cancel, or backgrounding. | Conditional (if PPG enabled) | Torch/camera released `< 500ms` on background/exit. | Physical-device lifecycle & permission test | `PD-002` / Conditional |

---

## 4. Privacy (`NFR-PRV-001`–`002` -> 5 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-PRV-001.01** | `NFR-PRV-001` | Zero Unconsented Transmission & No Account | The app shall transmit zero user health data externally in R1 and shall never require user registration or cloud login. | Must / R1 | `0` unconsented external network requests. | Network proxy / packet inspection | `ADR-002` / Draft |
| **NFR-PRV-001.02** | `NFR-PRV-001` | Data Minimization & Permission Transparency | Only data strictly needed for active features shall be stored, and every runtime permission shall be preceded by plain-language rationale. | Must / R1 | `100%` permissions justified before OS prompt. | Permission walkthrough & `PRIVACY_NOTES.md` audit | `FR-ONB-003` / Draft |
| **NFR-PRV-001.03** | `NFR-PRV-001` | Verified User Export & Full Deletion | Users shall be able to export all local records and permanently wipe all user tables and scheduled notifications. | Must / R1 | `0` user rows & `0` pending alerts after Delete All. | DB & notification-queue wipe QA | `FR-PRV-002`, `FR-PRV-003` / Draft |
| **NFR-PRV-002.01** | `NFR-PRV-002` | In-Memory-Only PPG Frame Processing | Raw camera frames used for PPG estimation shall remain strictly in volatile memory and never be saved to disk or sent over network. | Conditional (if PPG enabled) | `0` saved image/video files; `0` uploads. | Native code audit & filesystem diff | `FR-PPG-005` / Conditional |
| **NFR-PRV-002.02** | `NFR-PRV-002` | No Undisclosed Telemetry or Analytics | No third-party analytics, crash-reporting, or behavioral tracking SDKs shall be added without explicit privacy assessment and user transparency. | Must / R1 | `0` undisclosed telemetry SDKs. | Dependency & Play Data Safety audit | `PRIVACY_NOTES.md` / Draft |

---

## 5. Usability (`NFR-USE-001`–`002` -> 4 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-USE-001.01** | `NFR-USE-001` | Low-Friction Primary Logging | Preset water logging shall complete in `<= 2` taps and daily check-in in `< 30s` on prototype/MVP flows. | Must / R1 | `<= 2` taps (water); `< 30s` (check-in) *(Proposed Target)*. | Usability test (`USER_RESEARCH_VALIDATION_PLAN.md`) | `DOC-03` / Proposed |
| **NFR-USE-001.02** | `NFR-USE-001` | Flat Navigation & Forgiving Undo | Primary features shall sit within a shallow 4-tab + focused-stack structure, with undo/edit support for accidental logs and non-punitive goal feedback. | Must / R1 | `<= 2` taps from Home to any core task; undo/edit works. | Heuristic & usability review | `DOC-03` / Draft |
| **NFR-USE-002.01** | `NFR-USE-002` | Plain, Age-Inclusive Language | All labels, onboarding, and error states shall avoid medical/technical jargon and mystery-only icons. | Must / R1 | `100%` interactive icons paired with text/accessible labels. | Copy & usability review | `SRC-020` / Draft |
| **NFR-USE-002.02** | `NFR-USE-002` | Non-Diagnostic Health Communication | Copy shall clearly distinguish estimates (steps, water targets, PPG) from medical diagnosis and never offer treatment advice. | Must / R1 | `0` diagnostic/treatment claims. | Safety copy audit (`RELEASE_CHECKLIST.md`) | `ADR-003` / Draft |

---

## 6. Accessibility (`NFR-ACC-001`–`004` -> 6 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-ACC-001.01** | `NFR-ACC-001` | Minimum Touch Target Size & Spacing | All interactive controls shall have a minimum touch target of `48dp x 48dp` (Android) / `44pt x 44pt` (iOS) with adequate spacing (`>= 8dp`). | Must / R1 | `100%` interactive controls `>= 48dp` (`SRC-019`). | Layout inspector & manual audit | `SRC-019`, `P-04` / Draft |
| **NFR-ACC-001.02** | `NFR-ACC-001` | Gesture-Simple Interactions | Core workflows shall rely on single taps and vertical scrolling, avoiding precision-dependent double-taps, pinches, or hidden swipes. | Must / R1 | `0` core actions requiring complex gestures. | UI & motor-accessibility review | `SRC-020` / Draft |
| **NFR-ACC-002.01** | `NFR-ACC-002` | Dynamic Font Scaling up to 200% | Text shall scale with system font settings (`sp`) up to `200%` using flexible containers so critical text never clips or overlaps. | Must / R1 | `0` clipped/overlapping critical elements at `200%` scale. | Visual QA at `100%`, `150%`, `200%` Android font scale | `SRC-019` / Draft |
| **NFR-ACC-003.01** | `NFR-ACC-003` | Screen Reader Semantics & Focus Order | All screens shall provide action-oriented `accessibilityLabel`, `accessibilityRole`, logical traversal order, and announced validation errors for TalkBack/VoiceOver. | Must / R1 | `0` critical/high TalkBack blockers across core flows. | Manual TalkBack (Android) & VoiceOver (iOS) audit | `OBJ-05` / Draft |
| **NFR-ACC-004.01** | `NFR-ACC-004` | Visual Contrast Ratios | Text and interactive icons shall meet WCAG AA contrast against surfaces (`>= 4.5:1` normal text, `>= 3:1` large text/UI components). | Must / R1 | WCAG AA ratios across light/dark surfaces. | Automated contrast check + UI audit | `DOC-11` / Draft |
| **NFR-ACC-004.02** | `NFR-ACC-004` | Non-Color Status Cues & Accessible Charts | Statuses (goal met, signal quality, errors) shall pair color with text/icons; any future charts shall provide text/table alternatives. | Must / R1 | `100%` status indicators have non-color cue. | UI & color-blindness simulation review | `ENGINEERING_STANDARDS.md` / Draft |

---

## 7. Compatibility (`NFR-COMP-001`–`002` -> 5 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-COMP-001.01** | `NFR-COMP-001` | Target Android API & Device Matrix | App compatibility shall be verified against the approved minimum Android API level and representative budget/mid-range OEM device matrix. | Must / R1 | Defined & verified in `DOC-12` / `DOC-17`. | Physical-device matrix QA | `OI-003`, `OI-008` / **Open** |
| **NFR-COMP-001.02** | `NFR-COMP-001` | Hardware & Screen-Size Adaptation | App shall adapt cleanly across compact and large phone screens and degrade gracefully when step sensor, camera, or torch is absent. | Must / R1 | `0` crashes or clipped layouts across screen matrix. | Emulator + physical-device QA | `FR-ACT-004`, `FR-PPG-001` / Draft |
| **NFR-COMP-001.03** | `NFR-COMP-001` | Android Notification & OEM Compatibility | App shall support Android 13+ `POST_NOTIFICATIONS` runtime permissions and provide OEM battery-optimization guidance. | Must / R1 | Clean permission & fallback behavior on Android 13+. | Multi-OEM Android test | `RSK-002` / Draft |
| **NFR-COMP-002.01** | `NFR-COMP-002` | iOS-Ready Architectural Isolation | Shared UI, domain logic, and SQLite repositories shall avoid Android-only coupling, isolating native bridges in `modules/`. | Should / R1 | `0` Android-only native calls inside UI screens. | Architecture & code review | `ADR-001` / Draft |
| **NFR-COMP-002.02** | `NFR-COMP-002` | Expo SDK 54, Dev Builds & i18n Readiness | Dependencies shall remain aligned with Expo SDK 54 (`ADR-004`), native modules documented for dev builds (`RSK-003`), and layouts flexible for future i18n/RTL (`PD-006`). | Must / R1 | `npx expo install --check` passes; flexible text containers. | Expo CLI check & layout review | `ADR-004`, `PD-006` / Active |

---

## 8. Maintainability (`NFR-MNT-001`–`002` -> 4 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-MNT-001.01** | `NFR-MNT-001` | Strict TypeScript & Layered Architecture | Codebase shall maintain `"strict": true` and keep UI, business logic, native modules, and SQLite repositories cleanly separated (`ENGINEERING_STANDARDS.md`). | Must / R1 | `0` `tsc --noEmit` errors; clean layer boundaries. | CI `typecheck` & PR review | `ENGINEERING_STANDARDS.md` / Active |
| **NFR-MNT-001.02** | `NFR-MNT-001` | Automated CI Quality Gates | Every change shall pass `typecheck`, `eslint`, and Jest unit/integration tests before merge. | Must / R1 | CI workflow green on all PRs. | GitHub Actions / local CI run | `.github/workflows/ci.yml` / Active |
| **NFR-MNT-002.01** | `NFR-MNT-002` | Versioned SQLite Migrations | Schema updates shall use deterministic, versioned migrations (`PRAGMA user_version`) tested on upgrade paths without data loss. | Must / R1 | `100%` migration upgrade tests pass. | Automated migration test suite | `DOC-13` / Draft |
| **NFR-MNT-002.02** | `NFR-MNT-002` | Modular Extensibility for R2/R3 | R1 architecture shall allow adding R2 (trends, PDF, meds, eye-strain) and R3 (Health Connect, localization) without rewriting core persistence or routing. | Should / R1 | Clean repository/service interfaces. | Architecture review (`DOC-12`) | `DOC-12` / Draft |

---

## 9. Offline Behavior (`NFR-OFF-001` -> 3 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-OFF-001.01** | `NFR-OFF-001` | Full Release 1 Offline Parity | All R1 features (onboarding, dashboard, steps, hydration, local reminders, check-ins, history, export, deletion) shall operate 100% offline. | Must / R1 | `100%` R1 workflows pass in airplane mode. | End-to-end airplane-mode QA | `ADR-002` / Draft |
| **NFR-OFF-001.02** | `NFR-OFF-001` | Zero Misleading Offline Errors | Offline operation shall never trigger "No internet connection" errors or infinite loading spinners for local features. | Must / R1 | `0` network-error prompts in offline mode. | Offline UI QA | `FR-DASH-002.02` / Draft |
| **NFR-OFF-001.03** | `NFR-OFF-001` | Isolation of Future Online Features | Any future R3 online feature (optional E2E cloud sync) shall be strictly opt-in and isolated from offline core flows. | Won't now (R1) / R3 | Core R1 unaffected by network state. | Scope & architecture review | `DOC-01` / Deferred |

---

## 10. Battery Efficiency (`NFR-BAT-001` -> 3 Child NFRs)

| Child ID | Parent | Name | Detailed Requirement & Rationale | Priority / Release | Target & Test Conditions | Verification Method | Dependencies & Status |
|---|---|---|---|---|---|---|---|
| **NFR-BAT-001.01** | `NFR-BAT-001` | Low-Power Step Tracking Budget | Step tracking shall use hardware step-counter deltas with zero continuous GPS polling, keeping background battery impact minimal. | Must / R1 | `< 2%` daily background battery *(Proposed Target)*; 24h reference test. | Android Battery Historian / profiler | `OI-008` / Proposed |
| **NFR-BAT-001.02** | `NFR-BAT-001` | Bounded PPG Camera & Torch Lifecycle | Camera PPG shall never run in the background and shall cap active torch/camera sessions to short bounded intervals to prevent thermal/battery drain. | Conditional (if PPG enabled) | `0` background camera/torch activity; bounded scan timeout. | Physical-device thermal & battery QA | `PD-002` / Conditional |
| **NFR-BAT-001.03** | `NFR-BAT-001` | OS-Native Notification Scheduling | Local reminders shall use OS scheduling APIs (`expo-notifications`) rather than polling timers or persistent wake-locks. | Must / R1 | `0` custom background polling loops for reminders. | Code & battery profile audit | `FR-REM-004` / Draft |
